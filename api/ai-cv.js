// អតិថិជន (Login រួច) ឱ្យ AI ជួយសរសេរ/កែសម្រួលខ្លឹមសារ CV; មានកំណត់ចំនួនដងក្នុងមួយថ្ងៃ
const L = require("./_lib");
const A = require("./_ai");
const E = process.env;

const BASE = `You are a professional CV writing assistant for Cambodian job seekers. Output ONLY the final text: no quotes, no markdown, no explanations. Never invent employers, dates, degrees, numbers or achievements that are not in the input. Keep it concise and professional.`;
const LANG = {
  km: `LANGUAGE: Write ENTIRELY in natural, correct written Khmer (ភាសាខ្មែរ) as used in professional Cambodian CVs and job applications. Use correct Khmer spelling and standard CV vocabulary (e.g. បទពិសោធន៍, ទទួលខុសត្រូវលើ, គ្រប់គ្រង, សម្របសម្រួល, បង្កើន, កាត់បន្ថយ). Avoid literal word-for-word translation from English and avoid awkward or archaic phrasing. Keep names, company names, job titles written in Latin and software or tool names (Excel, QuickBooks) exactly as given. Write numbers as given in the input. If the input is in English, translate it faithfully into Khmer.`,
  en: `LANGUAGE: Write ENTIRELY in clear, professional English as used in international CVs. No first-person pronouns ("I", "my"); use implied subject and strong action verbs; past tense for past jobs and present tense for the current job. If the input is in Khmer, translate it faithfully into English; keep names exactly as given.`,
};
const RULE = {
  profile: "Write a professional self-introduction of 2-3 sentences (max 60 words). Use the position and any facts given.",
  experience: "Rewrite the work experience. Keep exactly this format: one line per job: 'Job title - Company (Start - End)'. Under each job add lines that start with '- ' (2-4 achievements/duties, each starting with an action verb). Keep all facts and the same jobs; do not add jobs or numbers.",
  skills: "Return 6-10 relevant skills for the position as ONE line separated by commas. Merge with the user's existing skills (keep levels like 'Excel:90' if present; never add levels yourself).",
};

// សមាមាត្រអក្សរខ្មែរក្នុងអក្សរទាំងអស់
function rightLang(t, lang, field) {
  const kh = (t.match(/[\u1780-\u17FF]/g) || []).length, lat = (t.match(/[A-Za-z]/g) || []).length;
  const r = kh + lat ? kh / (kh + lat) : 0;
  return lang === "km" ? r >= (field === "skills" ? 0.3 : 0.6) : r < 0.05;
}

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
    const miss = A.missing();
    if (miss.length) return res.status(500).json({ error: A.missingMsg(miss) });
    const u = await L.userFrom(req);
    if (!u) return res.status(401).json({ error: "login required" });
    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const field = String(b.field || "");
    if (!RULE[field]) return res.status(400).json({ error: "field មិនត្រឹមត្រូវ" });
    const text = String(b.text || "").trim().slice(0, 1500);
    const lang = b.lang === "en" ? "en" : "km";
    const position = String(b.position || "").trim().slice(0, 120);
    if (field === "experience" && text.length < 5) return res.status(400).json({ error: "សូមបញ្ចូលបទពិសោធន៍ជាមុនសិន ដើម្បីឱ្យ AI ជួយកែសម្រួល" });
    if (!text && !position) return res.status(400).json({ error: "សូមបញ្ចូលមុខតំណែងដែលចង់បានជាមុនសិន" });

    // កំណត់ចំនួនដងក្នុងមួយថ្ងៃ (Admin មិនកំណត់)
    const p = await L.sb(`profiles?id=eq.${u.id}&select=is_admin`);
    if (!(p && p[0] && p[0].is_admin)) {
      const limit = Number(E.AI_DAILY_LIMIT || 10), day = new Date().toISOString().slice(0, 10);
      let row;
      try { row = await L.sb(`ai_usage?user_id=eq.${u.id}&day=eq.${day}&select=n`); }
      catch (e) { return res.status(500).json({ error: "មិនទាន់មានតារាង ai_usage សូម Run ai-templates.sql ក្នុង Supabase" }); }
      const n = (row && row[0] && row[0].n) || 0;
      if (n >= limit) return res.status(429).json({ error: `ប្រើ AI គ្រប់ ${limit} ដងសម្រាប់ថ្ងៃនេះហើយ សូមសាកថ្ងៃស្អែក` });
      await L.sb("ai_usage?on_conflict=user_id,day", { method: "POST", headers: { Prefer: "resolution=merge-duplicates" }, body: JSON.stringify({ user_id: u.id, day, n: n + 1 }) });
    }

    const sys = BASE + " " + LANG[lang] + " " + RULE[field];
    const usr = `Position: ${position || "(not given)"}\nUser text:\n${text || "(empty)"}`;
    const clean = (t) => t.replace(/^```[a-z]*\n?|```$/gm, "").trim();
    let out = clean(await A.callAI(sys, usr, { max: 700, temp: 0.5 }));
    // ពិនិត្យភាសា៖ ខុសភាសា → សាកម្តងទៀតមួយដង
    if (out && !rightLang(out, lang, field)) {
      const again = clean(await A.callAI(sys, usr + `\n\nYour previous answer was in the wrong language:\n${out}\n\nRewrite it ENTIRELY in ${lang === "km" ? "Khmer (ភាសាខ្មែរ)" : "English"}.`, { max: 700, temp: 0.3 }));
      if (again) out = again;
    }
    if (!out) return res.status(502).json({ error: "AI មិនបានឆ្លើយ សូមសាកម្តងទៀត" });
    res.status(200).json({ text: out.slice(0, 2000) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: String(e.message || e) });
  }
};
