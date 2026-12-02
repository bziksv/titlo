/** Build-time only: link resources without copying media or overwriting directories. */
import { existsSync, lstatSync, readlinkSync, symlinkSync, unlinkSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
export function prepare(root) {
  const standalone = path.join(root, ".next/standalone");
  if (!existsSync(path.join(standalone, "server.js"))) throw new Error("Run npm run build first");
  for (const [source, target] of [
    [path.join(root, "public"), path.join(standalone, "public")],
    [path.join(root, ".next/static"), path.join(standalone, ".next/static")],
  ]) {
    if (!existsSync(source)) throw new Error(`Missing resource: ${source}`);
    let stat;
    try { stat = lstatSync(target); } catch (error) { if (error.code !== "ENOENT") throw error; }
    if (stat) {
      if (!stat.isSymbolicLink()) throw new Error(`Refusing to overwrite directory: ${target}`);
      if (path.resolve(path.dirname(target), readlinkSync(target)) === source) continue;
      unlinkSync(target);
    }
    symlinkSync(source, target, "dir");
  }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  prepare(path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "..")));
}
