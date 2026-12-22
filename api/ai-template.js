// Admin ប៉ុណ្ណោះ៖ ឱ្យ AI (Claude) ស្នើរចនាម៉ូដែល CV ជា JSON (ពណ៌ + Layout) ហើយត្រួតពិនិត្យតម្លៃមុនផ្ញើត្រឡប់
const L = require("./_lib");
const E = process.env;

const hex = (s, d) => (typeof s === "string" && /^#[0-9a-fA-F]{6}$/.test(s.trim()) ? s.trim().toLowerCase() : d);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const mix = (h, t, p) => "#" + rgb(h).map((v, i) => Math.round(v + (rgb(t)[i] - v) * p).toString(16).padStart(2, "0")).join("");
// ធ្វើឱ្យងងឹតរហូតដល់ Contrast ជាមួយពណ៌ផ្ទៃ គ្រប់គ្រាន់
const ensure = (h, bg, min) => { let c = h, n = 0; while (contrast(c, bg) < min && n++ < 30) c = mix(c, bg == "#ffffff" ? "#000000" : "#ffffff", 0.08); return c; };

function clean(s) {
  if (!s || typeof s !== "object") return null;
  const layout = ["band", "hero", "side"].includes(s.layout) ? s.layout : "band";
  const name = String(s.name || "").replace(/[<>"]/g, "").trim().slice(0, 40);
  if (!name) return null;
  let a = hex(s.a, "#2b50aa"), b = hex(s.b, "#14213d");
  a = ensure(a, "#ffffff", layout === "side" ? 4.5 : 3);
  b = ensure(b, "#ffffff", 7);
  let hd = null, hdt = null, hp = null;
  if (layout === "hero" || (layout === "band" && s.hd)) {
    hd = hex(s.hd, b);
    hdt = contrast(hd, "#ffffff") >= contrast(hd, "#111111") ? "#ffffff" : "#111111";
    hp = ensure(hex(s.hp, a), hd, 3);
    if (contrast(hp, hd) < 3) hp = hdt;
  }
  let bg = hex(s.bg, "#ffffff");
  if (lum(bg) < 0.85) bg = "#ffffff";
  return {
    name, layout, a, b, hd, hdt, hp, bg,
    heading: ["underline", "bar", "caps", "plain"].includes(s.heading) ? s.heading : "underline",
    font: s.font === "serif" ? "serif" : "sans",
  };
}

const SYSTEM = `You design CV (resume) template styles for a Cambodian online shop. Reply with ONLY a JSON array of exactly 3 distinct objects, no markdown, no commentary.
Each object: {"name": short Khmer name (max 30 chars, describe style/colour),
"layout": "band" (plain header on top) | "hero" (coloured header band with photo) | "side" (coloured left sidebar with photo),
"a": accent hex (#rrggbb), "b": dark heading hex, "hd": header background hex (hero/band with coloured header, else null),
"hp": accent text hex used on the header, "bg": very light page background hex (or "#ffffff"),
"heading": "underline"|"bar"|"caps"|"plain", "font": "sans"|"serif"}.
Make the 3 options clearly different (layout, colour, heading style). Colours must look professional and print well. Follow the user's request about colour, profession, mood.`;

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
    const provider = E.AI_PROVIDER || (E.GROQ_API_KEY ? "groq" : "anthropic");
    const keyName = provider === "groq" ? "GROQ_API_KEY" : "ANTHROPIC_API_KEY";
    const miss = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", keyName].filter((k) => !E[k]);
    if (miss.length) return res.status(500).json({ error: "Vercel មិនទាន់មាន Environment Variables៖ " + miss.join(", ") + " (ដាក់ក្នុង Settings > Environment Variables រួច Redeploy)" });
    const u = await L.userFrom(req);
    if (!u) return res.status(401).json({ error: "login required" });
    const p = await L.sb(`profiles?id=eq.${u.id}&select=is_admin`);
    if (!(p && p[0] && p[0].is_admin)) return res.status(403).json({ error: "admin only" });
    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const prompt = String(b.prompt || "").trim().slice(0, 400);
    if (prompt.length < 3) return res.status(400).json({ error: "សូមពិពណ៌នាម៉ូដែលដែលចង់បាន" });

    let text = "";
    if (provider === "groq") {
      const model = E.AI_MODEL || "openai/gpt-oss-120b";
      const body = { model, max_tokens: 3000, temperature: 0.8, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: prompt }] };
      if (model.includes("gpt-oss")) body.reasoning_effort = "low";
      const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: "Bearer " + E.GROQ_API_KEY, "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const j = await r.json();
      if (!r.ok) return res.status(502).json({ error: (j.error && j.error.message) || "Groq error " + r.status });
      text = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || "";
    } else {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": E.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: E.AI_MODEL || "claude-haiku-5-5", max_tokens: 1200, system: SYSTEM, messages: [{ role: "user", content: prompt }] }),
      });
      const j = await r.json();
      if (!r.ok) return res.status(502).json({ error: (j.error && j.error.message) || "AI error " + r.status });
      text = (j.content || []).map((c) => c.text || "").join("");
    }
    const m = text.match(/\[[\s\S]*\]/);
    let arr = [];
    try { arr = JSON.parse(m ? m[0] : text); } catch (e) {}
    const out = (Array.isArray(arr) ? arr : []).map(clean).filter(Boolean).slice(0, 3);
    if (!out.length) return res.status(502).json({ error: "AI ឆ្លើយមិនត្រឹមត្រូវ សូមសាកម្តងទៀត" });
    res.status(200).json({ templates: out });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
};
module.exports.clean = clean;
