// ជំនួយសម្រាប់ Serverless functions (មិនមែនជា Route ទេ ព្រោះចាប់ផ្តើមដោយ _)
const crypto = require("crypto");
const E = process.env;

const hmac = (s) => crypto.createHmac("sha512", E.PAYWAY_API_KEY).update(s).digest("base64");
const reqTime = () => new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14); // YYYYMMDDHHmmss (UTC)

// ហៅ Supabase REST ដោយប្រើ service_role (ដំណើរការតែលើ Server ប៉ុណ្ណោះ)
async function sb(path, opt = {}) {
  const r = await fetch(E.SUPABASE_URL + "/rest/v1/" + path, {
    ...opt,
    headers: {
      apikey: E.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: "Bearer " + E.SUPABASE_SERVICE_ROLE_KEY,
      "Content-Type": "application/json",
      ...(opt.headers || {}),
    },
  });
  const t = await r.text();
  if (!r.ok) throw new Error("db " + r.status + " " + t);
  return t ? JSON.parse(t) : null;
}

// បញ្ជាក់ថាអ្នកហៅជានរណា តាម Token ដែល Login ក្នុង Browser
async function userFrom(req) {
  const tk = (req.headers.authorization || "").replace(/^Bearer /, "");
  if (!tk) return null;
  const r = await fetch(E.SUPABASE_URL + "/auth/v1/user", {
    headers: { apikey: E.SUPABASE_SERVICE_ROLE_KEY, Authorization: "Bearer " + tk },
  });
  return r.ok ? r.json() : null;
}

// សួរ PayWay ដោយផ្ទាល់ថាប្រតិបត្តិការនេះបានបង់ពិតឬទេ (មិនទុកចិត្តទិន្នន័យដែលគេផ្ញើមក)
async function checkTran(tran) {
  const t = reqTime();
  const r = await fetch(E.PAYWAY_BASE_URL + "/api/payment-gateway/v1/payments/check-transaction-2", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ req_time: t, merchant_id: E.PAYWAY_MERCHANT_ID, tran_id: tran, hash: hmac(t + E.PAYWAY_MERCHANT_ID + tran) }),
  });
  return r.json();
}

// បានបង់ពិត = status APPROVED និងចំនួនទឹកប្រាក់ស្មើនឹងសរុបការបញ្ជាទិញ
function approved(j, total) {
  const d = (j && j.data) || {};
  const ok = d.payment_status === "APPROVED" || d.payment_status_code === 0 || d.payment_status_code === "0";
  const cand = [d.original_amount, d.total_amount, d.payment_amount, d.amount].filter((x) => x !== undefined && x !== null);
  if (!ok || !cand.length) return false;
  return Math.abs(Number(cand[0]) - Number(total)) < 0.005;
}

const TPL = { classic: "បុរាណ", modern: "ទំនើប", minimal: "សាមញ្ញ", side: "ជួរចំហៀង" };

// ផ្ញើសារទៅ Telegram (Token សម្ងាត់នៅលើ Server ប៉ុណ្ណោះ)
async function tg(text) {
  if (!E.TELEGRAM_BOT_TOKEN || !E.TELEGRAM_CHAT_ID) return false;
  try {
    const r = await fetch("https://api.telegram.org/bot" + E.TELEGRAM_BOT_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: E.TELEGRAM_CHAT_ID, text: String(text).slice(0, 3900), disable_web_page_preview: true }),
    });
    if (!r.ok) console.error("telegram", r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error("telegram failed");
    return false;
  }
}

// សរសេរសារអំពីការបញ្ជាទិញ
async function orderText(id, title) {
  const rows = await sb(`orders?id=eq.${Number(id)}&select=id,name,contact,method,total,status,service_info,order_items(price,service,products(name))`);
  const o = rows && rows[0];
  if (!o) return title + " #" + id;
  const items = (o.order_items || []).map((i) => "- " + ((i.products && i.products.name) || "?") + (i.service ? " (+សេវា Admin ធ្វើ CV)" : "") + "  $" + Number(i.price).toFixed(2)).join("\n");
  let t = `${title} #${o.id}\nអតិថិជន៖ ${o.name}\nទំនាក់ទំនង៖ ${o.contact}\nវិធីទូទាត់៖ ${o.method}\nស្ថានភាព៖ ${o.status === "paid" ? "បានបង់" : "រង់ចាំ"}\n${items}\nសរុប៖ $${Number(o.total).toFixed(2)}`;
  if (o.service_info) {
    const d = o.service_info;
    t += `\n\nសេវា Admin ធ្វើ CV ឱ្យ\nឈ្មោះ៖ ${d.name || ""}\nមុខតំណែង៖ ${d.position || ""}\nម៉ូដែល CV៖ ${TPL[d.template] || d.template || "-"}`;
  }
  if (E.SITE_URL) t += `\n\nបើក Admin៖ ${E.SITE_URL}`;
  return t;
}

async function markPaid(id) {
  const rows = await sb("orders?id=eq." + Number(id) + "&status=eq.pending", {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ status: "paid" }),
  });
  if (rows && rows.length) {
    try { await tg(await orderText(id, "✅ ទូទាត់រួចរាល់ (ABA PayWay)")); } catch (e) { console.error("notify paid failed"); }
  }
}

module.exports = { E, hmac, reqTime, sb, userFrom, checkTran, approved, markPaid, tg, orderText };
