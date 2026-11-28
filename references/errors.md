# 错误时怎么做

| error_code | 退出码 | 含义 | 怎么做 |
| --- | --- | --- | --- |
| `PAYMENT_REQUIRED` | 0 | 需要微信支付。`status` 是 `payment_required` | 不要当失败，不要改参数重跑。把 `weixin_pay_required` 交给 `weixinpay_pay`，付完后用相同参数加 `--out-trade-no` 再执行一次 |
| `PLAN_LIMIT` | 1 | 条数超过付费上限 | 不要自动改成 30 或 50 再跑。说明上限，或引导到 https://www.guaikei.com 开通 TOKEN。用户同意降低条数后才能重跑，那是一次新的支付 |
| `INVALID_ARGS` | 1 | 缺参数，或关键词、链接、枚举、条数不合法。还没支付 | 按 message 追问。不要猜，也不要改成合法值后自动执行 |
| `NO_MATCH` | 0 | 没有结果。`status` 是 `empty`。详情没有任何字段、作品既没有列表也没有博主数据，也算这里 | 如实说。放宽时间或换词必须先问过用户，而且是一次新的支付 |
| `PENDING` | 1 | 结果还在处理。`message` 含「仍在处理中」 | 用同一个 `--out-trade-no` 和相同业务参数再执行一次。这是接着等，不是新的支付 |
| `EXPIRED` | 1 | 支付码已过期，用户还没付成 | 去掉 `--out-trade-no` 重新执行。这是新的一笔支付。不要带着过期单号再查 |
| `CANCELLED` | 1 | 订单已取消 | 去掉 `--out-trade-no` 重新执行。不要再查这个单号 |
| `BODY_MISMATCH` | 1 | 这次参数和第一次下单时不一致 | 保留 `--out-trade-no`。用第一次输出里 `request` 的同一组关键词、链接、条数和枚举再执行。不要改参数，也不要新开一笔 |
| `WXPAY` | 1 | 支付渠道这次没确认完成 | 保留 `--out-trade-no` 和相同参数再执行一次。不要新开一笔 |
| `NOT_FOUND` | 1 | 单号或任务不存在 | 不要编任务 id。转述 `message`。用户要再查就去掉 `--out-trade-no` 重新支付 |
| `CONSUMED` | 1 | 这个 `--out-trade-no` 已经取过结果 | 不要用同一单号再查。下一次查询去掉 `--out-trade-no`，重新支付 |
| `FAILED` | 1 | 这次没有拿到可用内容。作品结果里的 `error` 会写进 `message` | 转述 `message`。不要用同一单号反复查。用户同意后再付一笔 |
| `TASK` | 1 | 任务暂时没确认 | 保留 `--out-trade-no` 和相同参数再执行一次。不要换任务 id |
| `BAD_REQUEST` | 1 | 请求不完整 | 转述 `message`。不要支付，也不要换单号硬查 |
| `API_ERROR` | 1 | 没有任务、结果无法识别、网络、超时，或上面没有列出的失败 | 转述 `message`。已经有 `--out-trade-no`，且是超时或网络失败时，用相同参数再试一次。第一次调用还没有单号就超时的，不要立刻再执行，告诉用户可能没拿到支付码；马上再跑会生成新的支付单 |

进程还在跑时不要再开一条相同命令。成功、`NO_MATCH`、`FAILED` 或 `CONSUMED` 之后，下一次新问题都要重新走支付。

## English

中文表是准的。这里只写动作。

| error_code | Do this |
| --- | --- |
| `PAYMENT_REQUIRED` | Not a failure. Pass `weixin_pay_required` to `weixinpay_pay`. After payment, rerun with the same flags plus `--out-trade-no`. |
| `PLAN_LIMIT` | Do not shrink the limit and rerun. Tell the user the cap, or send them to https://www.guaikei.com for a TOKEN. A smaller limit is a new payment, only after they agree. |
| `INVALID_ARGS` | Ask using `message`. Do not guess, and do not rewrite the flags and run. |
| `NO_MATCH` | Say there was no match. Changing the query is a new payment. Ask first. |
| `PENDING` | Same `--out-trade-no` and the same flags. This waits on the current payment. |
| `EXPIRED` / `CANCELLED` | Drop `--out-trade-no` and start again. That is a new payment. |
| `BODY_MISMATCH` | Keep `--out-trade-no`. Rerun with the first `request` unchanged. Do not start a new payment. |
| `WXPAY` / `TASK` | Keep `--out-trade-no` and the same flags, and run once more. Do not start a new payment. |
| `NOT_FOUND` | Relay `message`. Do not invent a task id. A new query drops `--out-trade-no` and pays again. |
| `CONSUMED` | This trade number is used up. Drop it and pay again for the next query. |
| `FAILED` | Relay `message`. Do not poll the same trade number. A new payment only after the user agrees. |
| `BAD_REQUEST` | Relay `message`. Do not pay, and do not swap in another trade number. |
| `API_ERROR` | Relay `message`. If this run already has `--out-trade-no` and the failure is timeout or network, rerun once with the same flags. If the first run timed out before any trade number, do not immediately run again. Say the payment code may be missing, and another run would start a new order. |

Do not start the same command again while one is still running. After success, `NO_MATCH`, `FAILED`, or `CONSUMED`, the next question starts a new payment.
