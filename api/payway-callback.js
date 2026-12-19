// PayWay ហៅមកទីនេះ (return_url/pushback) ពេលបង់ប្រាក់រួច
// យើងមិនជឿទិន្នន័យដែលផ្ញើមកទេ គ្រាន់តែយក tran_id ទៅសួរ PayWay ម្តងទៀតដោយ Hash ផ្ទាល់ខ្លួន
const L = require("./_lib");

module.exports = async (req, res) => {
  try {
    let b = req.body || {};
    if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
    const tran = String(b.tran_id || "");
    if (!tran) return res.status(200).json({ ok: false });

    const rows = await L.sb("orders?payway_tran_id=eq." + encodeURIComponent(tran) + "&select=id,total,status");
    const o = rows && rows[0];
    if (o && o.status === "pending") {
      const j = await L.checkTran(tran);
      if (L.approved(j, o.total)) await L.markPaid(o.id);
      else console.log("callback: not approved", JSON.stringify(j));
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false });
  }
};
