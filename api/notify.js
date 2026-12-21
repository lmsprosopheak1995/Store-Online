// ជូនដំណឹងទៅ Telegram ពេលមានការបញ្ជាទិញថ្មី (ផ្ញើម្តងតែមួយក្នុងមួយការបញ្ជាទិញ)
const L = require("./_lib");

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
    const u = await L.userFrom(req);
    if (!u) return res.status(401).json({ error: "login required" });
    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

    // សាកល្បងការភ្ជាប់ (Admin ប៉ុណ្ណោះ)
    if (b.test) {
      const p = await L.sb(`profiles?id=eq.${u.id}&select=is_admin`);
      if (!(p && p[0] && p[0].is_admin)) return res.status(403).json({ error: "admin only" });
      const ok = await L.tg("✅ ភ្ជាប់ Telegram ជោគជ័យ - ហាងឌីជីថល");
      return res.status(ok ? 200 : 500).json({ ok, hint: ok ? "" : "ពិនិត្យ TELEGRAM_BOT_TOKEN និង TELEGRAM_CHAT_ID" });
    }

    if (!L.E.TELEGRAM_BOT_TOKEN || !L.E.TELEGRAM_CHAT_ID) return res.status(200).json({ ok: false, skipped: "not configured" });
    const id = Number(b.order_id);
    if (!id) return res.status(400).json({ error: "bad order" });

    // កក់សិទ្ធិផ្ញើ (ការពារសារស្ទួន)
    const claimed = await L.sb(`orders?id=eq.${id}&user_id=eq.${u.id}&notified_at=is.null`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ notified_at: new Date().toISOString() }),
    });
    if (!claimed || !claimed.length) return res.status(200).json({ ok: true, skipped: "already notified" });

    const ok = await L.tg(await L.orderText(id, "🛒 ការបញ្ជាទិញថ្មី"));
    if (!ok) {
      await L.sb(`orders?id=eq.${id}`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ notified_at: null }) });
      return res.status(500).json({ ok: false });
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
};
