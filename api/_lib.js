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

async function markPaid(id) {
  await sb("orders?id=eq." + Number(id) + "&status=eq.pending", {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ status: "paid" }),
  });
}

module.exports = { E, hmac, reqTime, sb, userFrom, checkTran, approved, markPaid };
