/**
 * Production-запуск после `npm run build` (output: standalone).
 * Копирует public и static, слушает PORT (по умолчанию 3001).
 */
import { cpSync, existsSync, lstatSync, mkdirSync, rmSync, symlinkSync } from "fs";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const STANDALONE = path.join(ROOT, ".next/standalone");
const PORT = process.env.PORT ?? "3001";

if (!existsSync(path.join(STANDALONE, "server.js"))) {
  console.error("Сначала выполните: npm run build");
  process.exit(1);
}

const mediaSrc = path.join(ROOT, "public/media/module-videos");
const mediaDst = path.join(STANDALONE, "public/media/module-videos");

// Не копировать ~1GB роликов и не падать, если на месте уже симлинк/каталог.
try {
  rmSync(mediaDst, { recursive: true, force: true });
} catch {
  /* нет пути */
}

cpSync(path.join(ROOT, "public"), path.join(STANDALONE, "public"), {
  recursive: true,
  filter: (src) => {
    const rel = path.relative(path.join(ROOT, "public"), src);
    return rel !== "media/module-videos" && !rel.startsWith(`media/module-videos${path.sep}`);
  },
});
mkdirSync(path.join(STANDALONE, ".next"), { recursive: true });
cpSync(path.join(ROOT, ".next/static"), path.join(STANDALONE, ".next/static"), {
  recursive: true,
});

if (existsSync(mediaSrc)) {
  mkdirSync(path.join(STANDALONE, "public/media"), { recursive: true });
  try {
    rmSync(mediaDst, { recursive: true, force: true });
  } catch {
    /* нет пути */
  }
  symlinkSync(mediaSrc, mediaDst);
  console.log(`Linked module-videos → ${mediaSrc}`);
}

console.log(`Starting standalone on http://localhost:${PORT}`);

const child = spawn("node", ["server.js"], {
  cwd: STANDALONE,
  stdio: "inherit",
  env: { ...process.env, PORT, HOSTNAME: process.env.HOSTNAME ?? "0.0.0.0" },
});

child.on("exit", (code) => process.exit(code ?? 0));
