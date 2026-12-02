/** Canonical owner: root, PM2_HOME=/root/.pm2. No npm or startup writes. */
// PM2 ecosystem is CommonJS by contract.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("node:path");
module.exports = {
  apps: [{
    name: "titlo-site",
    script: path.join(__dirname, ".next/standalone/server.js"),
    cwd: path.join(__dirname, ".next/standalone"),
    interpreter: process.execPath,
    exec_mode: "fork",
    instances: 1,
    kill_timeout: 10000,
    restart_delay: 1000,
    max_restarts: 10,
    env: {
      NODE_ENV: "production",
      PORT: "3003",
      HOSTNAME: "0.0.0.0",
      NEXT_PUBLIC_LK_URL: "https://cabinet.titlo.ru",
      LK_API_BASE_URL: "https://cabinet.titlo.ru",
    },
  }],
};
