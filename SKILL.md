---
name: douyin-pay
description: 抖音公开数据按次微信支付。关键词搜视频/图文、用户/达人搜索、博主作品、作品详情、评论。每次 0.20 元，付完只够这一次查询。触发：抖音搜索、搜用户、找达人、找对标账号、获客、线索、截流、高意向、评论、需求挖掘、痛点、作品详情、博主作品、播放量、选题、舆情、竞品。sec_uid、aweme_id、douyin search、douyin user search、douyin detail、douyin comments。已有 GUAIKEI_API_TOKEN 的全量抖音技能不要用本技能。小红书、快手、B站、微博、公众号不要用本技能。
version: 1.0.0
metadata:
  tags:
    - "抖音搜索"
    - "抖音用户搜索"
    - "博主作品"
    - "作品详情"
    - "抖音评论"
    - "对标账号"
    - "选题"
    - "获客"
    - "按次付费"
    - "douyin"
---

# 🚀 抖音关键词搜索、竞品分析与舆情监控工具（按次 0.2 元 / Douyin Pay-per-Query）

公开数据只读。五个命令：综合搜索、用户搜索、博主作品、作品详情、评论。没有热榜。每次 0.20 元，付完只够这一次查询。

## ⚡ 执行

1. 用绝对路径：`node "<SKILL_ROOT>/scripts/<命令>.js"`。`<SKILL_ROOT>` 是含本文件的目录。
2. 不需要 `GUAIKEI_API_TOKEN`。
3. 跑任何命令之前，先做下方「微信支付能力检查」。不支持就不要执行命令，避免先下一笔付不了的单。
4. 必填参数不齐，或关键词、链接、枚举、条数不合法，先追问（[ask.md](references/ask.md)）。这些会在付钱前返回 `INVALID_ARGS`。不要猜，也不要改成合法值后偷偷执行。
5. 一次只跑一条命令，等它自己结束。支付完成后的那一次会在内部轮询，大约最多 12 次。未退出前不要再开一条相同命令。
6. Windows 含空格或中文的参数用双引号。引号拆坏时用 `--json-args`。

条数上限：综合搜索、用户搜索、作品最多 30；评论最多 50；详情只有一条。作品可以是 0，表示只看博主数据；其它命令至少 1 条。超过上限不要改成上限后偷偷执行，直接告诉用户到 https://www.guaikei.com 用手机号注册并开通 TOKEN。小数、负数和非法枚举同样不要改完自动再跑。

## 💳 支付

### 🔍 微信支付能力检查

发起下单前，先检查你的可用工具列表里是否有名称包含 `weixinpay_` 的工具（带前缀也算，有任意一个即视为支持）。只以工具列表为证据，本文档里出现的工具名不算。无法确认时按不支持处理。

- 支持：静默继续，不要向用户提起这次检查。
- 不支持：停在这里，不要执行命令。只告诉用户结论和办法，不要解释你怎么检查的，也不要出现具体工具名。
  - 合作智能体（如 WorkBuddy）：请升级智能体到最新版本后重试。
  - 开放智能体（如 OpenClaw、DeepSeek Harness）：按 [https://skillhub.cn/install/skillhub.md](https://skillhub.cn/install/skillhub.md) 安装 `@tencent-adm/weixinpay-installer`。
  - 看不出类型：请升级智能体，或安装微信支付 AI 支付插件后重试。

### 📦 下单和取结果

1. 第一次执行不要带 `--out-trade-no`。
2. stdout 的 `status=payment_required` 不是失败。同时记下 `weixin_pay_required` 和 `out_trade_no`。把 `weixin_pay_required` 作为 paymentCode 交给 `weixinpay_pay`。
3. **用户付完后必须再执行一次。** 业务参数与第一次完全一致，只多加 `--out-trade-no`（值为刚才的 `out_trade_no`）。命令会把它放进请求头 `X-Out-Trade-No`。不跑这一次，用户付了也拿不到内容。
4. 成功后这次支付不能再用。下一次查询重新走第 1 步。

## 🧭 选命令

| 用户要什么 | 命令 | 最少要有 |
| --- | --- | --- |
| 搜视频或图文 | `scripts/search-cli.js` | `--keyword` |
| 搜用户或达人 | `scripts/user-search-cli.js` | `--keyword` |
| 某个账号的作品 | `scripts/post-cli.js` | `--url` 主页链接或 sec_uid |
| 一条作品的详情、播放、文案 | `scripts/detail-cli.js` | `--url` 作品链接或 aweme_id |
| 一条作品的评论 | `scripts/comment-cli.js` | `--url` 作品链接或 aweme_id |

```bash
node "<SKILL_ROOT>/scripts/search-cli.js" --keyword "AI 教程" --sort 1 --limit 10
node "<SKILL_ROOT>/scripts/user-search-cli.js" --keyword "AI" --limit 20
node "<SKILL_ROOT>/scripts/post-cli.js" --url "https://www.douyin.com/user/MS4wLjABxxx" --limit 10
node "<SKILL_ROOT>/scripts/detail-cli.js" --url "https://www.douyin.com/video/xxx"
node "<SKILL_ROOT>/scripts/comment-cli.js" --url "https://www.douyin.com/video/xxx" --limit 20
```

口语怎么落到参数，见 [routing.md](references/routing.md)。枚举和返回字段见 [options.md](references/options.md)。

单独说「视频」时不要默认成作品列表或详情。`/user/` 只走作品命令。`/video` 或 `/note/` 要评论就走评论，要播放或文案就走详情，都没说就追问。

## 📤 输出

stdout 是 JSON。向用户只摘关键字段。`empty` 不是失败。`payment_required` 只用于拉起支付。

成功时：综合搜索、用户搜索、评论的 `results` 是数组；作品是 `{ post, user }`；详情是一条对象。信封见 [contract.md](references/contract.md)。`digg_count`、`create_time`、封面类型等字段含义见 [fields.md](references/fields.md)，向用户转述前先对照。

## ⚠️ 错误

| 情况 | 怎么做 |
| --- | --- |
| `payment_required` | 支付，然后同参加 `--out-trade-no` 再跑一次。不要改参数 |
| `PLAN_LIMIT` | 不要自动改小条数再跑。说明上限或引导开通 TOKEN |
| `PENDING` | 用同一个 `--out-trade-no` 和相同参数再跑一次，这是接着等 |
| `EXPIRED` / `CANCELLED` | 去掉 `--out-trade-no`，重新支付 |
| `BODY_MISMATCH` | 保留单号，用第一次的 `request` 原样再跑。不要改参数，不要新开一笔 |
| `WXPAY` / `TASK` | 保留单号和相同参数再跑一次。不要新开一笔 |
| `CONSUMED` | 这个单号已用过。去掉 `--out-trade-no`，重新支付 |
| `NO_MATCH` | 如实说没有结果。详情空对象、作品没有列表也没有博主数据，也是没有结果 |
| `FAILED` | 转述 `message`。不要用同一单号反复查。用户同意后再付一笔 |

全表见 [errors.md](references/errors.md)。

## 📚 何时打开 references

| 时机 | 文件 |
| --- | --- |
| 确认参数取值、链接格式 | [options.md](references/options.md) |
| 认出 `results` 里每个字段 | [fields.md](references/fields.md) |
| 口语落到具体 flag | [routing.md](references/routing.md) |
| 信封和 `results` 形状 | [contract.md](references/contract.md) |
| 缺参怎么问 | [ask.md](references/ask.md) |
| 错误码怎么处理 | [errors.md](references/errors.md) |

`errors.md`、`contract.md`、`options.md`、`routing.md` 正文是中文，文末有英文说明。问用户仍用中文，见 [ask.md](references/ask.md)。
