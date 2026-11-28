const https = require("https");
const config = require("./config");

function request(method, path, headers, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: config.HOST,
        path,
        method,
        headers,
        timeout: config.REQUEST_TIMEOUT_MS,
      },
      (res) => {
        let raw = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          raw += chunk;
        });
        res.on("end", () => {
          let json = null;
          try {
            json = raw ? JSON.parse(raw) : null;
          } catch (err) {
            reject(new Error("响应不是 JSON"));
            return;
          }
          resolve({
            status: res.statusCode,
            headers: res.headers,
            json,
          });
        });
      },
    );
    req.on("timeout", () => {
      req.destroy(new Error("请求超时"));
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

function header(headers, name) {
  const wanted = name.toLowerCase();
  for (const key of Object.keys(headers || {})) {
    if (key.toLowerCase() === wanted) return headers[key];
  }
  return "";
}

async function invoke(payload, outTradeNo) {
  const body = JSON.stringify(payload);
  const headers = {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
  };
  if (outTradeNo) headers["X-Out-Trade-No"] = outTradeNo;
  const res = await request("POST", config.INVOKE_PATH, headers, body);
  if (res.status === 402) {
    return {
      paymentRequired: true,
      outTradeNo: header(res.headers, "x-out-trade-no") || (res.json && res.json.out_trade_no) || "",
      paymentCode:
        header(res.headers, "weixinpay-required") ||
        (res.json && res.json.WeixinPay && res.json.WeixinPay["WeixinPay-Required"]) ||
        "",
      prompt: (res.json && res.json.WeixinPay && res.json.WeixinPay.prompt) || "",
      amount: (res.json && res.json.amount) || "0.20",
    };
  }
  if (res.status !== 200 || !res.json || res.json.code !== "SUCCESS") {
    throw responseError(res, `支付确认失败 HTTP ${res.status}`);
  }
  return { paymentRequired: false, content: res.json.content, outTradeNo: res.json.out_trade_no || outTradeNo };
}

function responseError(res, fallback) {
  const body = res.json || {};
  const error = new Error(body.message || body.errmsg || fallback);
  error.code = body.code || "API_ERROR";
  if (body.out_trade_no) error.outTradeNo = body.out_trade_no;
  return error;
}

async function pollTask(outTradeNo, taskId) {
  const path = `${config.TASK_PATH}?id=${encodeURIComponent(taskId)}`;
  for (let i = 0; i < config.POLL_ATTEMPTS; i += 1) {
    const res = await request("GET", path, { "X-Out-Trade-No": outTradeNo }, null);
    const code = res.json && res.json.code;
    if (res.status === 200 && code === "PENDING") {
      await new Promise((resolve) => setTimeout(resolve, config.POLL_INTERVAL_MS));
      continue;
    }
    if (res.status === 200 && code === "SUCCESS") return res.json;
    const error = responseError(res, `查询失败 HTTP ${res.status}`);
    if (!error.code || error.code === "API_ERROR") error.code = code || "TASK";
    throw error;
  }
  const error = new Error("结果仍在处理中，请用同一 --out-trade-no 再查一次");
  error.code = "PENDING";
  throw error;
}

module.exports = { invoke, pollTask };
