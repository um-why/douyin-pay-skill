const pkg = require("../package.json");

module.exports = {
  SKILL_ID: "douyin-pay",
  SKILL_VERSION: pkg.version,
  HOST: process.env.GUAIKEI_PAY_HOST || "www.guaikei.com",
  INVOKE_PATH: "/skillpay/invoke",
  TASK_PATH: "/skillpay/douyin/task",
  POLL_ATTEMPTS: 12,
  POLL_INTERVAL_MS: 3000,
  REQUEST_TIMEOUT_MS: 20000,
};
