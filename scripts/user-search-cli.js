#!/usr/bin/env node
const { start } = require("./run");

start({
  action: "user_search",
  limitText: "付费版用户搜索最多 30 条。",
  required: ["keyword"],
  numbers: ["limit"],
  rules: {
    keyword: { kind: "string", label: "关键词", minRunes: 1, maxRunes: 50 },
    limit: { kind: "int", flag: "--limit", min: 1, max: 30, planLimit: true },
  },
  defaults: { limit: 10, out_trade_no: "" },
  help: "node scripts/user-search-cli.js --keyword \"AI\" [--limit 1-30] [--out-trade-no 单号] [--dry-run]",
  body(values) {
    return { keyword: values.keyword, limit: values.limit };
  },
});
