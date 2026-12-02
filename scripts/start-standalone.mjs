/** Read-only convenience launcher. PM2 runs server.js directly. Prepare after build. */
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.env.PORT ??= "3001";
process.env.HOSTNAME = "0.0.0.0";
// Same process: SIGTERM/SIGINT reach Next directly, with no npm/child wrapper.
await import(path.join(root, ".next/standalone/server.js"));
