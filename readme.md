[English](README.en.md)

# 🚀 抖音数据实时获取工具｜关键词搜索 · 用户搜索 · 博主作品 · 作品详情 · 视频评论（0.2 元/次 · 无需登录）

> **💡一句话价值**：微信付 0.2 元查一次抖音公开数据，直接拿到视频、达人、作品、详情和评论的结构化 JSON。找爆款选题、对标账号、单条播放和评论区原话，不用注册，也不用登录抖音。

**一句话简介**：抖音公开数据按次付费技能。支持关键词搜索视频与图文、用户/达人搜索、博主作品与粉丝数据、单条作品详情、视频图文评论。每次 0.20 元。不登录、不发布、不点赞、不评论。关键词：抖音搜索、抖音用户搜索、抖音评论、需求挖掘、获客、线索、竞品截流、痛点、播放量、作品详情、博主作品、对标账号、竞品分析、选题挖掘、舆情监控、按次付费、微信支付、douyin search、douyin user search、douyin detail、douyin comments。

**当前版本**：`1.0.0`，[更新日志](references/changelog.md)。

适合先试一条：找爆款选题、找对标账号、看某个博主最近发了什么、看一条视频的播放和文案、看评论区在说什么。

查得多了，到 [抖音数据实时获取工具](https://www.guaikei.com) 用手机号注册并开通 TOKEN，按套餐继续用，也覆盖微博、小红书等其它平台。

## ✨ 你能直接拿来用的

| 你要做的事 | 怎么说 | 一次能看多少 |
| --- | --- | --- |
| 找爆款、看近期内容 | 搜「AI 教程」，按点赞最高 | 最多 30 条 |
| 找达人、找对标账号 | 搜做这个方向的账号 | 最多 30 个 |
| 看某个账号的内容和粉丝 | 贴上主页链接 | 最多 30 条作品；只要粉丝和获赞也可以 |
| 拆一条视频的文案和播放 | 贴上视频链接 | 这一条 |
| 看评论区的原话 | 贴上视频链接，看评论 | 最多 50 条 |

结果是 JSON：标题、作者、点赞、评论、收藏、分享、链接、发布时间。交给表格，或让 AI 整理成选题、竞品和评论摘要。

## ⏱️ 30 秒开始

对你的 AI 助手直接说：

> 用抖音按次查询，搜「AI 教程」里点赞最多的 10 条。

助手会拉起微信支付，金额 **0.20 元**。付完后它用同一次查询取回结果。下一次新问题再付 0.2 元。

自己跑也可以。需要 Node.js 16.14 及以上，没有别的依赖，也不用配置 TOKEN。

```bash
node scripts/search-cli.js --keyword "AI 教程" --sort 1 --limit 10
```

第一次运行会在屏幕上给出支付信息。付完后，用刚才那组参数加上 `--out-trade-no` 再执行一次，等这条命令自己结束。

Windows 下，带空格或中文的参数用双引号。

## 📋 复制就能查

```bash
# 点赞最多的内容
node scripts/search-cli.js --keyword "AI 教程" --sort 1 --limit 10

# 近 7 天的最新内容
node scripts/search-cli.js --keyword "AI 模型" --sort 2 --time 7 --limit 20

# 找账号
node scripts/user-search-cli.js --keyword "美妆达人" --limit 20

# 这个博主最近的作品（主页链接、短链或 sec_uid 都可以）
node scripts/post-cli.js --url "https://www.douyin.com/user/MS4wLjABxxx" --limit 20

# 只要粉丝、关注、获赞
node scripts/post-cli.js --url "https://www.douyin.com/user/MS4wLjABxxx" --limit 0

# 这一条的文案、播放、点赞
node scripts/detail-cli.js --url "https://www.douyin.com/video/xxx"

# 评论原文
node scripts/comment-cli.js --url "https://www.douyin.com/video/xxx" --limit 40
```

排序：`--sort 0` 综合，`1` 最多点赞，`2` 最新。时间：`--time 1` 一天内，`7` 近一周，`180` 近半年。只要视频加 `--content 1`，只要图文加 `--content 2`。

## 👀 付完你会看到

```json
{
  "status": "success",
  "error_code": "OK",
  "out_trade_no": "S...",
  "results": [
    {
      "desc": "3 分钟讲透 RAG",
      "author_nickname": "某某说AI",
      "author_sec_uid": "MS4wLjABAAAA…",
      "digg_count": 13324,
      "comment_count": 118,
      "collect_count": 11486,
      "url": "https://www.douyin.com/video/7625...",
      "create_time": 1775434101
    }
  ]
}
```

`digg_count` 是点赞。作者主页是 `https://www.douyin.com/user/` 加上 `author_sec_uid`，拿去查他的作品。空结果会标明没有匹配，这一次查询已经完成。

## 🔑 什么时候改用 TOKEN

- 每天都要查，单次 0.2 元会比套餐贵
- 一次要超过 30 条作品，或超过 50 条评论
- 还要热榜，或要微博、小红书、快手、微信、TikTok

打开 [抖音数据实时查询SKILL](https://www.guaikei.com)，用手机号注册并开通 TOKEN。按次套餐单次可以拉到更多条。

## 📑 参数一览

| 命令 | 必填 | 常用可选 |
| --- | --- | --- |
| `scripts/search-cli.js` | `--keyword` | `--sort` `--time` `--duration` `--content` `--limit`（1–30，默认 10） |
| `scripts/user-search-cli.js` | `--keyword` | `--limit`（1–30，默认 10） |
| `scripts/post-cli.js` | `--url` 主页 | `--limit`（0–30，默认 10；0 表示只看博主数据） |
| `scripts/detail-cli.js` | `--url` 作品 | 无条数，固定一条 |
| `scripts/comment-cli.js` | `--url` 作品 | `--limit`（1–50，默认 20） |

作品链接支持 `douyin.com/video/`、`douyin.com/note/`、`v.douyin.com` 短链，以及一串数字作品 ID。

给 AI 执行用的完整说明在 [SKILL.md](SKILL.md)。字段含义在 [references/fields.md](references/fields.md)。
