#!/usr/bin/env python3
"""Read-only preflight and HTTP checks; never starts another user's PM2 daemon."""
import json
import os
import pathlib
import pwd
import re
import subprocess
import sys
import urllib.request
import xml.etree.ElementTree as ET


def require_root():
    if os.geteuid() != 0 or os.environ.get("PM2_HOME") != "/root/.pm2":
        raise RuntimeError("Deploy requires root and PM2_HOME=/root/.pm2")


def check_owner(apps, listeners):
    matches = [a for a in apps if a.get("name") == "titlo-site"]
    if len(matches) != 1 or matches[0]["pm2_env"].get("status") != "online":
        raise RuntimeError("Expected exactly one existing online root titlo-site")
    pid = int(matches[0]["pid"])
    if not listeners:
        raise RuntimeError("No listener on 3003; investigate before deploying")
    for listener in listeners:
        current = int(listener)
        seen = set()
        while current != pid:
            if current <= 1 or current in seen:
                raise RuntimeError(f"Unexpected listener PID {listener} on 3003")
            seen.add(current)
            status = pathlib.Path(f"/proc/{current}/status").read_text()
            if int(status.split("Uid:")[1].split()[0]) != 0:
                raise RuntimeError("Port 3003 is not owned by root")
            current = int(status.split("PPid:")[1].split()[0])
    if pathlib.Path(f"/proc/{pid}").stat().st_uid != 0:
        raise RuntimeError("Canonical process is not root-owned")
    return matches[0]


def reject_other_pm2():
    for user in pwd.getpwall():
        if user.pw_uid == 0:
            continue
        dump = pathlib.Path(user.pw_dir) / ".pm2/dump.pm2"
        if dump.exists():
            for app in json.loads(dump.read_text()):
                env = app.get("pm2_env", app)
                if (env.get("name") == "titlo-site" or str(env.get("PORT")) == "3003") and env.get("status") != "stopped":
                    raise RuntimeError(f"Non-stopped foreign PM2 dump: {dump}")
    # Inspect live processes, including daemons with custom PM2_HOME; no `sudo -u ... pm2`.
    for proc in pathlib.Path("/proc").iterdir():
        if not proc.name.isdigit():
            continue
        try:
            env = dict(item.split(b"=", 1) for item in (proc / "environ").read_bytes().split(b"\0") if b"=" in item)
            identity = env.get(b"name") == b"titlo-site" or env.get(b"PORT") == b"3003"
            if identity and (proc.stat().st_uid != 0 or env.get(b"PM2_HOME") not in (None, b"/root/.pm2")):
                raise RuntimeError(f"Foreign live PM2 process: {proc.name}")
            if env.get(b"PM2_HOME") not in (None, b"/root/.pm2"):
                home = pathlib.Path(os.fsdecode(env[b"PM2_HOME"]))
                dump = home / "dump.pm2"
                if dump.exists():
                    for app in json.loads(dump.read_text()):
                        item = app.get("pm2_env", app)
                        if (item.get("name") == "titlo-site" or str(item.get("PORT")) == "3003") and item.get("status") != "stopped":
                            raise RuntimeError(f"Foreign PM2 dump: {dump}")
        except (FileNotFoundError, ProcessLookupError):
            pass


def parse_listener_pids(output):
    """ss is port-filtered; require PID attribution for every listening socket."""
    pids = set()
    lines = [line for line in output.splitlines() if line.strip()]
    if not lines:
        raise RuntimeError("No listening socket returned by ss")
    for line in lines:
        found = re.findall(r"\bpid=([0-9]+)\b", line)
        if not found or any(int(pid) <= 0 for pid in found):
            raise RuntimeError("Listening socket has no valid PID attribution: " + line)
        pids.update(int(pid) for pid in found)
    return pids


def listener_pids(port):
    port = int(port)
    if not 1 <= port <= 65535:
        raise ValueError("Invalid TCP port")
    result = subprocess.run(["ss", "-H", "-lntp", "sport", "=", f":{port}"],
                            capture_output=True, text=True, check=True)
    return parse_listener_pids(result.stdout)


class NoHealthRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise RuntimeError(f"Health endpoint redirected (HTTP {code}): {req.full_url}")


def health(port):
    base = f"http://127.0.0.1:{int(port)}"
    # Never consult HTTP(S)_PROXY/ALL_PROXY or follow redirects away from this listener.
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoHealthRedirect())
    for route in ("/api/health/", "/"):
        with opener.open(base + route, timeout=10) as response:
            if response.status != 200 or not response.read():
                raise RuntimeError(f"Unhealthy {route}")
    with opener.open(base + "/sitemap.xml", timeout=15) as response:
        if response.status != 200:
            raise RuntimeError("Sitemap HTTP status")
        # Read the entire response; ET rejects truncation, HTML and malformed XML.
        root = ET.fromstring(response.read())
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    if root.tag != ns + "urlset" or not root.findall(ns + "url"):
        raise RuntimeError("Expected nonempty sitemap urlset")
    for url in root.findall(ns + "url"):
        loc = url.findtext(ns + "loc", "")
        if not loc.startswith("https://titlo.ru/"):
            raise RuntimeError(f"Unexpected sitemap URL: {loc}")


def preflight(snapshot):
    require_root()
    daemon_pid = int(pathlib.Path("/root/.pm2/pm2.pid").read_text().strip())
    daemon = pathlib.Path(f"/proc/{daemon_pid}")
    if daemon.stat().st_uid != 0 or b"PM2" not in (daemon / "cmdline").read_bytes():
        raise RuntimeError("Existing canonical root PM2 daemon could not be verified")
    if not pathlib.Path("/root/.pm2/rpc.sock").is_socket():
        raise RuntimeError("Root PM2 RPC socket missing; refusing daemon bootstrap")
    reject_other_pm2()
    apps = json.loads(subprocess.check_output(["pm2", "jlist"], text=True))
    app = check_owner(apps, listener_pids(3003))
    if snapshot:
        env = app["pm2_env"]
        old = {"name": "titlo-site", "script": env["pm_exec_path"], "cwd": env["pm_cwd"],
               "args": env.get("args", []), "interpreter": env.get("exec_interpreter", "node"),
               "exec_mode": "fork", "instances": 1, "env": env.get("env", {}), "kill_timeout": 10000}
        for key in ("PORT", "HOSTNAME", "NODE_ENV", "PATH", "NEXT_PUBLIC_LK_URL", "LK_API_BASE_URL"):
            if key in env:
                old["env"][key] = env[key]
        pathlib.Path(snapshot).write_text(json.dumps({"apps": [old]}))
        os.chmod(snapshot, 0o600)


if __name__ == "__main__":
    try:
        if sys.argv[1] == "health":
            health(int(sys.argv[2]))
        elif sys.argv[1] == "listener-pids":
            print("\n".join(str(pid) for pid in sorted(listener_pids(sys.argv[2]))))
        elif sys.argv[1] == "preflight":
            preflight(sys.argv[2] if len(sys.argv) > 2 else None)
        else:
            raise ValueError("Expected health, listener-pids or preflight")
    except Exception as error:
        print(f"Deployment check failed: {error}", file=sys.stderr)
        sys.exit(1)
