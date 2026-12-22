// ហៅ AI (Groq ឬ Anthropic) ដោយប្រើ Environment Variables ដូចគ្នាសម្រាប់គ្រប់ Function
const E = process.env;
const provider = () => E.AI_PROVIDER || (E.GROQ_API_KEY ? "groq" : "anthropic");
const keyName = () => (provider() === "groq" ? "GROQ_API_KEY" : "ANTHROPIC_API_KEY");
const missing = () => ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", keyName()].filter((k) => !E[k]);
const missingMsg = (m) => "Vercel មិនទាន់មាន Environment Variables៖ " + m.join(", ") + " (ដាក់ក្នុង Settings > Environment Variables រួច Redeploy)";

async function callAI(system, user, o = {}) {
  const max = o.max || 1200, temp = o.temp === undefined ? 0.7 : o.temp;
  if (provider() === "groq") {
    const model = E.AI_MODEL || "openai/gpt-oss-120b";
    const body = { model, max_tokens: max + 1800, temperature: temp, messages: [{ role: "system", content: system }, { role: "user", content: user }] };
    if (model.includes("gpt-oss")) body.reasoning_effort = "low";
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", { method: "POST", headers: { Authorization: "Bearer " + E.GROQ_API_KEY, "content-type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json();
    if (!r.ok) throw new Error((j.error && j.error.message) || "Groq error " + r.status);
    return (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || "";
  }
  const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "x-api-key": E.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" }, body: JSON.stringify({ model: E.AI_MODEL || "claude-haiku-5-5", max_tokens: max, system, messages: [{ role: "user", content: user }] }) });
  const j = await r.json();
  if (!r.ok) throw new Error((j.error && j.error.message) || "AI error " + r.status);
  return (j.content || []).map((c) => c.text || "").join("");
}
module.exports = { callAI, missing, missingMsg };
