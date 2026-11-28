# 输出

stdout 是一份 JSON。向用户只摘关键字段，不要整份粘贴。`empty` 不是失败。`payment_required` 也不是失败，它表示要先支付。

命令内部会创建任务并按任务 id 查询。任务 id 会出现在成功结果的 `task_id` 里，但下一次新查询不要靠它复用，要重新支付。

## 待支付

```json
{
  "status": "payment_required",
  "error_code": "PAYMENT_REQUIRED",
  "message": "需要微信支付后才能获取内容",
  "out_trade_no": "S...",
  "weixin_pay_required": "<paymentCode>",
  "prompt": "本次使用微信支付，请将 WeixinPay-Required 的值作为 paymentCode 交给 weixinpay_pay，以向用户申请支付授权。",
  "amount": "0.20",
  "currency": "CNY",
  "request": {}
}
```

把 `weixin_pay_required` 交给 `weixinpay_pay`。付完后用 `request` 里的同一组业务参数，加上 `--out-trade-no`，再执行一次。不要改关键词、链接或条数。

## 成功、空结果、错误

```json
{
  "status": "success | empty | error",
  "error_code": "OK | NO_MATCH | PLAN_LIMIT | INVALID_ARGS | PENDING | EXPIRED | CANCELLED | BODY_MISMATCH | WXPAY | NOT_FOUND | API_ERROR | CONSUMED | FAILED | TASK | BAD_REQUEST",
  "message": "说明",
  "out_trade_no": "S...",
  "task_id": "uuid",
  "request": {},
  "results": []
}
```

- `status=success`：`results` 有数据。`error_code` 为 `OK`。
- `status=empty`：没有匹配。`error_code` 为 `NO_MATCH`。数组是 `null` 或空数组。详情是没有任何有效字段的对象。作品是没有列表、也没有博主数据。退出码 0。
- `status=error`：看 `error_code` 和 `message`。作品采集失败时 `message` 是结果里的 `error`，`error_code` 为 `FAILED`，`results` 仍保留原对象。
- `request` 是这次发给支付接口的正文，含 `skill_id`、`skill_version`、`action` 和业务字段。
- 没有 `cost`。价格固定在待支付信封的 `amount`，为 `0.20`。

## `results` 的形状

| 命令 | 成功时 |
| --- | --- |
| 综合搜索、用户搜索、评论 | 数组 |
| 博主作品 | 对象：`{ "post": [], "user": {} }` |
| 详情 | 一条对象，不是数组，不含评论 |

字段以接口原样为准。每个字段是什么意思，见 [fields.md](fields.md)。

## 向用户怎么说

- 视频：标题或描述、作者、点赞、链接、时间。
- 用户：昵称、粉丝、获赞，以及主页 `https://www.douyin.com/user/{sec_uid}`。
- 评论：摘几条原文和点赞，不要把几十条 JSON 贴进对话。
- 不要编造手机号、微信号或未出现的数据。

错误应对见 [errors.md](errors.md)。

## English

stdout is one JSON object. Quote a few fields to the user. `empty` is a finished query with no match. `payment_required` means pay first, then rerun.

Pass `weixin_pay_required` to `weixinpay_pay`. After payment, rerun with the same business fields from `request` plus `--out-trade-no`. Do not change the keyword, URL, or limit. The next new question pays again. Do not reuse `task_id`.

- `status=success` and `error_code=OK`: `results` has data.
- `status=empty` and `error_code=NO_MATCH`: an array is `null` or `[]`. Detail is an object with no usable fields. A creator post result has neither posts nor a profile. Exit code 0.
- `status=error`: follow `error_code` and `message`. When a creator fetch fails, `message` is the result `error`, `error_code` is `FAILED`, and `results` still holds the object.
- Search, user search, and comments: `results` is an array. Creator posts: `{ "post": [], "user": {} }`. Detail: one object, no comments.
- `request` is the paid body: `skill_id`, `skill_version`, `action`, and the business fields. Price is `amount` `0.20` on the payment envelope. There is no `cost`.

Field names stay as returned. See [fields.md](fields.md). Actions for each code are in [errors.md](errors.md). Tell the user the title or description, author, likes, link, and time. For people, nickname, followers, total likes, and `https://www.douyin.com/user/{sec_uid}`. Quote a few comments. Do not invent phone numbers, WeChat ids, or fields that were not returned.
