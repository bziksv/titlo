import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, lstatSync, readlinkSync, rmSync, cpSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { prepare } from "../prepare-standalone.mjs";
const root = path.resolve(import.meta.dirname, "../..");
const require = createRequire(import.meta.url);
const fixture = (t) => {
  const dir = mkdtempSync(path.join(tmpdir(), "titlo-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(path.join(dir, ".next/standalone/.next"), { recursive: true });
  mkdirSync(path.join(dir, ".next/static"), { recursive: true });
  mkdirSync(path.join(dir, "public/media"), { recursive: true });
  writeFileSync(path.join(dir, ".next/standalone/server.js"), "");
  return dir;
};

test("PM2 runs one direct Node process from standalone", () => {
  const app = require(path.join(root, "ecosystem.config.cjs")).apps[0];
  assert.equal(app.name, "titlo-site");
  assert.equal(app.script, path.join(root, ".next/standalone/server.js"));
  assert.equal(app.cwd, path.join(root, ".next/standalone"));
  assert.equal(app.interpreter, process.execPath);
  assert.equal(app.instances, 1);
  assert.equal(app.env.PORT, "3003");
  assert.equal(app.env.HOSTNAME, "0.0.0.0");
});

test("preparation links resources, preserves media, is idempotent and refuses directories", (t) => {
  const dir = fixture(t);
  writeFileSync(path.join(dir, "public/media/sentinel"), "video");
  prepare(dir);
  prepare(dir);
  assert(lstatSync(path.join(dir, ".next/standalone/public")).isSymbolicLink());
  assert.equal(readlinkSync(path.join(dir, ".next/standalone/.next/static")), path.join(dir, ".next/static"));
  assert.equal(readFileSync(path.join(dir, "public/media/sentinel"), "utf8"), "video");
  rmSync(path.join(dir, ".next/standalone/public"));
  mkdirSync(path.join(dir, ".next/standalone/public"));
  assert.throws(() => prepare(dir), /Refusing to overwrite/);
});

test("runtime does not prepare/write/spawn and receives signals directly", async (t) => {
  const dir = fixture(t);
  mkdirSync(path.join(dir, "scripts"));
  cpSync(path.join(root, "scripts/start-standalone.mjs"), path.join(dir, "scripts/start-standalone.mjs"));
  const runtime = readFileSync(path.join(dir, "scripts/start-standalone.mjs"), "utf8");
  assert.doesNotMatch(runtime, /cpSync|rmSync|symlinkSync|spawn|child_process|writeFile/);
  writeFileSync(path.join(dir, ".next/standalone/server.js"), `
    process.on('SIGTERM', () => process.exit(23));
    setInterval(() => {}, 1000);
    console.log('READY ' + process.env.HOSTNAME);
  `);
  const child = spawn(process.execPath, [path.join(dir, "scripts/start-standalone.mjs")], { env: { ...process.env, HOSTNAME: "machine-name" } });
  t.after(() => child.kill("SIGKILL"));
  const [output] = await once(child.stdout, "data");
  assert.match(output.toString(), /READY 0.0.0.0/);
  const exited = once(child, "exit");
  child.kill("SIGTERM");
  assert.equal((await exited)[0], 23);
  assert(!lstatSync(path.join(dir, ".next/standalone")).isSymbolicLink());
});

test("owner checks and complete XML health parsing reject unsafe states", () => {
  const result = spawnSync("python3", ["-c", String.raw`
import importlib.util, pathlib
from unittest.mock import patch
from types import SimpleNamespace
spec = importlib.util.spec_from_file_location('checks', 'scripts/titlo-deploy-check.py')
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
app = {'name': 'titlo-site', 'pid': 12, 'pm2_env': {'status': 'online'}}
def rejects(fn):
    try: fn()
    except RuntimeError: return
    raise AssertionError('unsafe condition accepted')
with patch.object(m.os, 'geteuid', return_value=1000): rejects(m.require_root)
with patch.dict(m.os.environ, {'PM2_HOME':'/tmp/foreign'}): rejects(m.require_root)
with patch.object(pathlib.Path, 'stat', return_value=SimpleNamespace(st_uid=0)):
    assert m.check_owner([app], {'12'}) == app
    rejects(lambda: m.check_owner([], {'12'}))
    rejects(lambda: m.check_owner([app,app], {'12'}))
    rejects(lambda: m.check_owner([app], set()))
    with patch.object(pathlib.Path, 'read_text', return_value='Uid: 0 0 0 0\nPPid: 1\n'):
        rejects(lambda: m.check_owner([app], {'88'}))
    with patch.object(pathlib.Path, 'read_text', return_value='Uid: 1000 1000 1000 1000\nPPid: 12\n'):
        rejects(lambda: m.check_owner([app], {'88'}))
class Response:
    status=200
    def __init__(self, data): self.data=data
    def __enter__(self): return self
    def __exit__(self,*args): pass
    def read(self): return self.data
valid = b'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://titlo.ru/</loc></url></urlset>'
for payload, ok in [(valid,True),(valid[:-8],False),(b'<html/>',False),(valid.replace(b'https://titlo.ru/',b'https://wrong.ru/'),False)]:
    responses=iter([Response(b'ok'), Response(b'home'), Response(payload)])
    with patch.object(m.urllib.request.OpenerDirector, 'open', side_effect=lambda *a,**kw: next(responses)):
        try: m.health(12345)
        except Exception:
            assert not ok
        else: assert ok
# Proxy environment is ignored by an explicit empty ProxyHandler; redirects fail closed.
with patch.dict(m.os.environ, {'HTTP_PROXY':'http://invalid:9', 'HTTPS_PROXY':'http://invalid:9', 'ALL_PROXY':'http://invalid:9'}):
    with patch.object(m.urllib.request, 'build_opener') as build:
        build.return_value.open.side_effect = [Response(b'ok'), Response(b'home'), Response(valid)]
        m.health(3003)
        handlers = build.call_args.args
        assert isinstance(handlers[0], m.urllib.request.ProxyHandler)
        assert handlers[0].proxies == {}
        assert isinstance(handlers[1], m.NoHealthRedirect)
        assert build.return_value.open.call_args_list[0].args[0] == 'http://127.0.0.1:3003/api/health/'
rejects(lambda: m.NoHealthRedirect().redirect_request(SimpleNamespace(full_url='http://127.0.0.1:3003/'), None, 302, 'Found', {}, 'https://titlo.ru/'))
# IPv4, IPv6, wildcard, multiple descriptors/PIDs and sockets.
for address in ('0.0.0.0:3003', '[::]:3003', '*:3003', '127.0.0.1:3003'):
    line = f'LISTEN 0 511 {address} *:* users:(("next-server",pid=1155757,fd=22))'
    assert m.parse_listener_pids(line) == {1155757}
assert m.parse_listener_pids('LISTEN 0 511 *:3003 *:* users:(("node",pid=12,fd=2),("node",pid=13,fd=3))\nLISTEN 0 511 127.0.0.1:3003 *:* users:(("node",pid=12,fd=4))') == {12,13}
for output in ('', 'LISTEN 0 511 *:3003 *:*', 'LISTEN 0 511 *:3003 *:* users:(("node",pid=0,fd=3))', 'LISTEN 0 511 *:3003 *:* users:(("node",pid=12,fd=3))\nLISTEN 0 511 [::]:3003 *:*'):
    rejects(lambda: m.parse_listener_pids(output))
with patch.object(m.subprocess, 'run', return_value=SimpleNamespace(stdout='LISTEN 0 511 *:3003 *:* users:(("node",pid=12,fd=3))')) as run:
    assert m.listener_pids(3003) == {12}
    assert run.call_args.args[0] == ['ss','-H','-lntp','sport','=',':3003']
with patch.object(m.subprocess, 'run', side_effect=m.subprocess.CalledProcessError(1, 'ss')):
    try: m.listener_pids(3003)
    except m.subprocess.CalledProcessError: pass
    else: raise AssertionError('ss failure accepted')
# A stopped historical duplicate is allowed, but an online saved duplicate is not.
with patch.object(m.pwd, 'getpwall', return_value=[SimpleNamespace(pw_uid=1000,pw_dir='/fake')]), patch.object(pathlib.Path,'exists',return_value=True):
    with patch.object(pathlib.Path,'read_text',return_value='[{"name":"titlo-site","status":"online"}]'):
        rejects(m.reject_other_pm2)
    with patch.object(pathlib.Path,'read_text',return_value='[{"name":"titlo-site","status":"stopped"}]'), patch.object(pathlib.Path,'iterdir',return_value=[]):
        m.reject_other_pm2()
`], { cwd: root, encoding: "utf8", env: { ...process.env, PYTHONDONTWRITEBYTECODE: "1" } });
  assert.equal(result.status, 0, result.stderr);
});

test("non-root deployment aborts before PM2/git/build commands", (t) => {
  const dir = fixture(t);
  const bin = path.join(dir, "bin");
  mkdirSync(bin);
  writeFileSync(path.join(bin, "id"), "#!/bin/sh\nprintf '1000\\n'\n", { mode: 0o755 });
  writeFileSync(path.join(bin, "pm2"), "#!/bin/sh\nexit 99\n", { mode: 0o755 });
  const result = spawnSync("bash", ["scripts/deploy-titlo.sh", "a".repeat(40)], { cwd: root, env: { ...process.env, PATH: `${bin}:${process.env.PATH}` }, encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Only root/);
});

test("deployment builds isolated archive and preflights before promotion", () => {
  const script = readFileSync(path.join(root, "scripts/deploy-titlo.sh"), "utf8");
  assert.doesNotMatch(script, /reset --hard|pkill|git checkout|rm -rf/);
  assert.match(script, /npm ci --include=dev/);
  assert.match(script, /git -C "\$PROJECT" archive "\$SHA"/);
  assert.match(script, /flock -n 9/);
  assert(script.indexOf('python3 "$CHECK" preflight') < script.indexOf('git -C "$PROJECT" fetch'));
  assert(script.indexOf('wait_health "$PROBE_PORT"') < script.indexOf('PROMOTED=1'));
  assert(script.indexOf('preflight "$ROLLBACK"') < script.indexOf('PROMOTED=1'));
  assert.match(script, /pm2 start "\$ROLLBACK"/);
  assert.match(script, /Probe listener does not match/);
  assert.match(script, /python3 "\$CHECK" listener-pids "\$PROBE_PORT"/);
  assert.doesNotMatch(script, /lsof/);
});
