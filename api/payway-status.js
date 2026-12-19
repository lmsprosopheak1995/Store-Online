// Browser ហៅមកពេលអតិថិជនត្រឡប់ពី PayWay ដើម្បីពិនិត្យស្ថានភាព (បម្រុងករណី Callback យឺត)
const L = require("./_lib");

module.exports = async (req, res) => {
  try {
    const u = await L.userFrom(req);
    if (!u) return res.status(401).json({ error: "login required" });
    const id = Number(req.query.order);
    if (!id) return res.status(400).json({ error: "bad order" });

    const rows = await L.sb(`orders?id=eq.${id}&user_id=eq.${u.id}&select=id,total,status,payway_tran_id`);
    const o = rows && rows[0];
    if (!o) return res.status(404).json({ error: "not found" });

    let status = o.status;
    if (status === "pending" && o.payway_tran_id) {
      const j = await L.checkTran(o.payway_tran_id);
      if (L.approved(j, o.total)) { await L.markPaid(o.id); status = "paid"; }
      else console.log("status: not approved", JSON.stringify(j));
    }
    res.status(200).json({ status });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
};
