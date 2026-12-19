// បង្កើតសំណើទូទាត់ទៅ ABA PayWay (Purchase API) សម្រាប់ការបញ្ជាទិញមួយ
const L = require("./_lib");

// លំដាប់ Field សម្រាប់ Hash ត្រូវតាមឯកសារ PayWay ឱ្យបានច្បាស់លាស់
const ORDER = ["req_time","merchant_id","tran_id","amount","items","shipping","firstname","lastname","email","phone","type","payment_option","return_url","cancel_url","continue_success_url","return_deeplink","currency","custom_fields","return_params","payout","lifetime","additional_params","google_pay_token","skip_success_page","credit_narration","debit_narration"];

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
    const u = await L.userFrom(req);
    if (!u) return res.status(401).json({ error: "login required" });
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const oid = Number(body.order_id);
    if (!oid) return res.status(400).json({ error: "bad order" });

    const rows = await L.sb(`orders?id=eq.${oid}&user_id=eq.${u.id}&select=id,total,status,order_items(price,products(name))`);
    const o = rows && rows[0];
    if (!o || o.status !== "pending") return res.status(400).json({ error: "order not payable" });

    // tran_id ថ្មីរាល់ពេលសាកបង់ម្តងទៀត (<= 20 តួ)
    const tran = "S" + o.id + "T" + Date.now().toString(36);
    await L.sb(`orders?id=eq.${o.id}`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ payway_tran_id: tran }) });

    const site = L.E.SITE_URL.replace(/\/$/, "");
    const b64 = (s) => Buffer.from(s).toString("base64");
    const f = {
      req_time: L.reqTime(),
      merchant_id: L.E.PAYWAY_MERCHANT_ID,
      tran_id: tran,
      amount: Number(o.total).toFixed(2),
      items: b64(JSON.stringify(o.order_items.map((i) => ({ name: String((i.products && i.products.name) || "item").slice(0, 60), quantity: 1, price: Number(i.price) })))),
      type: "purchase",
      return_url: b64(site + "/api/payway-callback"),
      cancel_url: site + "/?cancel=" + o.id,
      continue_success_url: site + "/?paid=" + o.id,
      currency: "USD",
    };
    const joined = ORDER.map((k) => (f[k] === undefined ? "" : f[k])).join("");
    f.hash = L.hmac(joined);
    f.view_type = "hosted_view"; // មិនរួមក្នុង Hash

    res.status(200).json({ action: L.E.PAYWAY_BASE_URL + "/api/payment-gateway/v1/payments/purchase", fields: f });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
};
