# 抖音按次付费 (Douyin Pay-per-Query) 更新日志

## 1.0.0

- 五个命令：综合搜索、用户搜索、博主作品、作品详情、评论。每次 0.20 元，微信支付后只够这一次查询。
- 关键词、链接、枚举和条数在发起支付前校验。不合法返回 `INVALID_ARGS` 或 `PLAN_LIMIT`，不会先下单。
- 支付和任务查询把 `EXPIRED`、`CANCELLED`、`BODY_MISMATCH`、`WXPAY`、`PENDING`、`FAILED`、`NO_MATCH` 等码交到 stdout，调用方按码决定重试或重新支付。
- 详情没有任何有效字段，或作品既没有列表也没有博主数据，记为 `NO_MATCH`。作品结果里的 `error` 记为 `FAILED`。
- 标题和检索文案与全量抖音技能对齐，并标明按次付费。已有 `GUAIKEI_API_TOKEN` 时仍用全量技能。
- 下单前检查智能体是否有微信支付工具；没有则不要执行命令。付完后必须用相同业务参数加上 `--out-trade-no` 再执行一次。
