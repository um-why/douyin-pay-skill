[中文](readme.md)

# 🚀 Douyin data, live lookup｜Keyword search · Accounts · Creator posts · Post detail · Comments (CNY 0.20 each · No login)

> **💡 In one line**: Pay CNY 0.20 with WeChat, once, and get public Douyin data as JSON. Find breakout topics, peer accounts, one video's views and caption, or what the comments say. No signup, and no login to a Douyin account.

**About this skill**: Pay-per-query public Douyin data. Keyword search for videos and image posts, account search, a creator's posts and follower counts, one post's detail, and comments. CNY 0.20 each. It does not log in, post, like, or comment. Keywords: Douyin search, Douyin user search, Douyin comments, demand mining, lead generation, competitor research, pain points, views, post detail, creator posts, peer accounts, topic research, public opinion, pay per query, WeChat Pay, douyin search, douyin user search, douyin detail, douyin comments.

**Version**: `1.0.0`. [Changelog](references/changelog.md) is in Chinese.

Try one query first: a breakout topic, a peer account, what a creator posted recently, the caption and views on one video, or the comments.

For daily use, more than 30 posts, or more than 50 comments, register with a phone number at [guaikei.com](https://www.guaikei.com) and open a TOKEN. Plans also cover Weibo, Xiaohongshu, and other platforms.

## ✨ What you can ask for

| Goal | What to say | How much |
| --- | --- | --- |
| Breakout posts, recent content | Search "AI tutorial", most liked | Up to 30 |
| Creators, peer accounts | Search accounts in this niche | Up to 30 |
| One account's posts and followers | Paste the profile link | Up to 30 posts, or follower counts only |
| Caption, views, and likes on one video | Paste the video link | That one post |
| What the comments say | Paste the video link and ask for comments | Up to 50 |

The JSON includes title, author, likes, comments, collects, shares, link, and publish time. Put it in a sheet, or let an assistant turn it into topics, a competitor note, or a comment summary.

## ⏱️ Start in 30 seconds

Tell your assistant:

> Use pay-per-query Douyin search. Find the 10 most-liked posts for "AI tutorial".

The assistant opens WeChat Pay for **CNY 0.20**. After you pay, it reruns that same query and returns the result. The next question pays another CNY 0.20.

You can also run it yourself. Node.js 16.14 or newer is enough. There are no other dependencies, and no TOKEN to configure.

```bash
node scripts/search-cli.js --keyword "AI 教程" --sort 1 --limit 10
```

The first run prints the payment details. After you pay, run the same flags again with `--out-trade-no` and wait until the command exits.

On Windows, wrap arguments that contain spaces or Chinese in double quotes.

## 📋 Copy a query

```bash
# Most liked
node scripts/search-cli.js --keyword "AI 教程" --sort 1 --limit 10

# Newest from the last 7 days
node scripts/search-cli.js --keyword "AI 模型" --sort 2 --time 7 --limit 20

# Find accounts
node scripts/user-search-cli.js --keyword "美妆达人" --limit 20

# This creator's recent posts (profile URL, short link, or sec_uid)
node scripts/post-cli.js --url "https://www.douyin.com/user/MS4wLjABxxx" --limit 20

# Follower, following, and total likes only
node scripts/post-cli.js --url "https://www.douyin.com/user/MS4wLjABxxx" --limit 0

# Caption, views, and likes for one post
node scripts/detail-cli.js --url "https://www.douyin.com/video/xxx"

# Comment text
node scripts/comment-cli.js --url "https://www.douyin.com/video/xxx" --limit 40
```

Sort: `--sort 0` mixed, `1` most liked, `2` newest. Time: `--time 1` last day, `7` last week, `180` last half year. Videos only: `--content 1`. Image posts only: `--content 2`.

## 👀 After you pay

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

`digg_count` is likes. The profile is `https://www.douyin.com/user/` plus `author_sec_uid`. An empty result says there was no match, and that query is finished.

## 🔑 When to switch to a TOKEN

- You query every day, and CNY 0.20 each costs more than a plan
- You need more than 30 posts, or more than 50 comments, in one query
- You also want a hot list, or Weibo, Xiaohongshu, Kuaishou, WeChat, or TikTok

Open [guaikei.com](https://www.guaikei.com), register with a phone number, and turn on a TOKEN. Pay-per-use plans can pull more rows per call.

## 📑 Flags

| Command | Required | Often used |
| --- | --- | --- |
| `scripts/search-cli.js` | `--keyword` | `--sort` `--time` `--duration` `--content` `--limit` (1–30, default 10) |
| `scripts/user-search-cli.js` | `--keyword` | `--limit` (1–30, default 10) |
| `scripts/post-cli.js` | `--url` profile | `--limit` (0–30, default 10; 0 is profile counts only) |
| `scripts/detail-cli.js` | `--url` post | One post, no limit |
| `scripts/comment-cli.js` | `--url` post | `--limit` (1–50, default 20) |

Post links can be `douyin.com/video/`, `douyin.com/note/`, a `v.douyin.com` short link, or a numeric post id.

The agent instructions are in [SKILL.md](SKILL.md), in Chinese. Field names are in [references/fields.md](references/fields.md).
