# ហាងឌីជីថល (Supabase + Vercel Static)

## រចនាសម្ព័ន្ធ និងកន្លែងកែ
| ចង់កែអ្វី | ឯកសារ |
|---|---|
| Supabase URL/Key, អត្ថបទទូទាត់ (PAY_NOTE), បញ្ជីវិធីទូទាត់ | js/config.js |
| ពណ៌ ទំហំអក្សរ រូបរាងទាំងមូល | css/style.css |
| State, Helper ទូទៅ (esc, money, toast) | js/core.js |
| ទាញទិន្នន័យពី Database | js/api.js |
| ទំព័រហាង (បញ្ជី/ស្វែងរក/តម្រង) | js/shop.js |
| កន្ត្រក | js/cart.js |
| Login / ចុះឈ្មោះ (លេខទូរស័ព្ទ + លេខសម្ងាត់ ៦ ខ្ទង់) | js/auth.js |
| ទូទាត់ + បង្កើតការបញ្ជាទិញ | js/checkout.js |
| ការទិញរបស់ខ្ញុំ + ទាញយកឯកសារ | js/orders.js |
| Admin | js/admin.js |
| Menu, render, ចាប់ផ្តើម | js/main.js |
| តារាង + សិទ្ធិសុវត្ថិភាព | schema.sql |

## ដាក់លើ Vercel
Push ទាំង Folder ទៅ GitHub → Vercel > Add New Project → Framework: Other → Deploy។
ពេលកែឯកសារណាមួយ គ្រាន់តែ Commit/Push ទៅ GitHub នោះ Vercel នឹង Deploy ឡើងវិញ។

## ក្បួនបន្ថែម Feature ថ្មី
១. មុខងារទាញ/រក្សាទុកទិន្នន័យ → ដាក់ក្នុង js/api.js
២. ទំព័រថ្មី → បង្កើត js/ឈ្មោះ.js ថ្មី (function ត្រឡប់ HTML), បន្ថែមក្នុង index.html មុន main.js
៣. ចុះឈ្មោះទំព័រក្នុង render() នៅ js/main.js និងប៊ូតុងក្នុង nav()
៤. បើត្រូវការតារាងថ្មី → កែ schema.sql (បន្ថែម create table + policy)

## ABA PayWay (ទូទាត់ស្វ័យប្រវត្តិ)
| ឯកសារ | តួនាទី |
|---|---|
| api/payway-create.js | បង្កើតសំណើទូទាត់ (គណនា Hash លើ Server) |
| api/payway-callback.js | PayWay ហៅមកពេលបង់រួច រួចយើងសួរ PayWay ម្តងទៀតមុនកំណត់ "បានបង់" |
| api/payway-status.js | ពិនិត្យស្ថានភាពពេលអតិថិជនត្រឡប់មកវិញ |
| api/_lib.js | ជំនួយរួម |
| js/payway.js | ផ្នែក Browser |
| payway.sql | SQL ត្រូវ Run ម្តង |

### Environment Variables (Vercel > Project > Settings > Environment Variables)
- SUPABASE_URL = https://rospgsuwtuhnsrthejcb.supabase.co
- SUPABASE_SERVICE_ROLE_KEY = (សម្ងាត់ពី Supabase > Settings > API) កុំដាក់ក្នុង Code ឬ GitHub ឬផ្ញើឱ្យអ្នកណា
- PAYWAY_MERCHANT_ID = (ពី ABA)
- PAYWAY_API_KEY = (ពី ABA សម្ងាត់)
- PAYWAY_BASE_URL = https://checkout-sandbox.payway.com.kh (សាកល្បង) ឬ URL Production ដែល ABA ផ្តល់
- SITE_URL = https://ឈ្មោះហាងរបស់អ្នក.vercel.app
ក្រោយដាក់ Variable ត្រូវ Redeploy។

## មើលគំរូជាមុន / Form បំពេញ CV / សេវា Admin ធ្វើឱ្យ
- Run `cv.sql` ក្នុង Supabase SQL Editor ម្តង (បន្ថែមជួរថ្មី, Bucket `previews`, create_order ថ្មី)
- js/cv.js = Form CV, Preview និងទំព័រ Builder (រក្សាទុក PDF ដោយ window.print)
- js/detail.js = ទំព័រលម្អិតផលិតផល (រូបមើលជាមុន + ឧទាហរណ៍ CV)
- Admin កំណត់តម្លៃសេវាក្នុងផលិតផលនីមួយៗ (ទទេ = គ្មានសេវា) ហើយធីក "មាន Form បំពេញ CV"
- ពេលមានសេវា Admin ឃើញព័ត៌មានអតិថិជននៅក្នុង Admin > ការបញ្ជាទិញ > សេវា Admin ធ្វើ CV ឱ្យ អាចបើកជា PDF ហើយអាប់ឡូតឯកសារដែលធ្វើរួចផ្ញើជូនអតិថិជន

## Telegram ជូនដំណឹង
- Run `telegram.sql` ក្នុង Supabase ម្តង
- បង្កើត Bot ជាមួយ @BotFather ទទួលបាន Token (សម្ងាត់!) ហើយផ្ញើសារ ១ ទៅ Bot (ឬបន្ថែម Bot ចូលក្រុម)
- រក Chat ID ដោយបើក https://api.telegram.org/bot<TOKEN>/getUpdates ក្នុង Browser ហើយរក "chat":{"id":...}
- ដាក់ក្នុង Vercel Environment Variables៖ TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID រួច Redeploy
- Admin > "ផ្ញើសារសាកល្បង" ដើម្បីពិនិត្យ
- ឯកសារ៖ api/notify.js, api/_lib.js (tg, orderText), js/notify.js

## ម៉ូដែល CV ច្រើន
បន្ថែមម៉ូដែលថ្មី៖ (១) ដាក់ក្នុង CV_TEMPLATES នៅ js/cv.js (២) បន្ថែម CSS `.t-ឈ្មោះ` ក្នុង css/style.css

## Free / Premium
- Run `tier.sql` ក្នុង Supabase ម្តង
- ផលិតផលតម្លៃ 0 = Free (អ្នកចូលគណនីទាញយកបាន) តម្លៃ > 0 = Premium (ត្រូវទិញ)
- Free + មានតម្លៃសេវា Admin = អតិថិជនអាចទាញយកឥតគិតថ្លៃ ឬបង់តែសេវា Admin ធ្វើ CV ឱ្យ
- ម៉ូដែល CV៖ កំណត់ tier ក្នុង CV_TEMPLATES (js/cv.js) ម៉ូដែល premium មានសញ្ញាទឹកបើមិនទាន់ទិញផលិតផល Form CV ដែលមានតម្លៃ
- ចំណាំ៖ ការទាញយកឯកសារ Free/Premium ត្រូវបានការពារដោយ Supabase (Server) ឯសញ្ញាទឹកម៉ូដែល CV ជាការការពារកម្រិតស្រាលក្នុង Browser

## Premium Pass (បង់ម្តង ប្រើម៉ូដែល Premium ★ ទាំងអស់)
- Run `premium.sql` ក្នុង Supabase ម្តង
- ក្នុង Admin បន្ថែមផលិតផលមួយ (ឧ. "Premium Pass" តម្លៃ $5) ហើយធីក "★ ជា Premium Pass" (ឯកសារមិនចាំបាច់)
- អតិថិជនបង់ម្តង (បានបង់/Admin អនុម័ត) ហើយ Server (has_premium) ទទួលស្គាល់ជាសមាជិកជារៀងរហូត
- ម៉ូដែល Premium ក្នុង CV_TEMPLATES (js/cv.js) បើកស្វ័យប្រវត្តិ

## ទិញម៉ូដែល Premium មួយៗ (ក្រៅពី Premium Pass)
- Run `unlock.sql` ក្នុង Supabase ម្តង (បន្ថែម unlocks_template និងមុខងារ my_templates)
- ក្នុង Admin បន្ថែមផលិតផល (ឧ. "ម៉ូដែល CV ទំនើប" $2) ហើយជ្រើស "បើកម៉ូដែលតែមួយ៖ ទំនើប ★"
- អតិថិជនអាចទិញម៉ូដែលនីមួយៗ ឬ Premium Pass (បើកទាំងអស់) ហើយ Server ទទួលស្គាល់តាម my_templates()

## រចនាថ្មី (Professional) + ម៉ូដែល CV ៩ បែប
- Run `design.sql` ក្នុង Supabase ម្តង (ក្រោយ tier.sql) ដើម្បីឱ្យរូបថតក្នុង CV ដែលផ្ញើទៅ Admin ដាក់បាន
- css/style.css = រចនាទាំងមូល (Tokens ពណ៌/ស្រមោលនៅដើមឯកសារ) ដូរពណ៌ម៉ាកតាម --acc
- js/config.js = SHOP_NAME, TAGLINE, TELEGRAM_URL, PHONE (បង្ហាញក្នុង Header/Footer)
- js/shop.js = ទំព័រដើម (Hero, ម៉ូដែល CV, ផលិតផល, ជំហាន) ឯ js/main.js = Nav, Footer
- ម៉ូដែល CV ក្នុង js/cv.js (CV_TEMPLATES) layout ៣ បែប៖ band, hero (ក្បាលពណ៌ + រូប), side (ជួរចំហៀង + រូប)
- បន្ថែមម៉ូដែលថ្មី៖ ដាក់ក្នុង CV_TEMPLATES រួចបន្ថែម CSS `.t-ឈ្មោះ{--a:ពណ៌សំខាន់;--b:ពណ៌ក្បាល}`
- រូបថត CV បង្រួមក្នុង Browser ទៅ 240x240 មិនផ្ញើទៅ Server លុះត្រាតែស្នើសេវា Admin ធ្វើឱ្យ
- ជំនាញដាក់កម្រិតបាន៖ `Excel:90, Word:80` ម៉ូដែលរូប/ជួរចំហៀងបង្ហាញជារបារ

## ✨ AI បង្កើតម៉ូដែល CV (Admin)
- Run `ai-templates.sql` ក្នុង Supabase SQL Editor ម្តង (បង្កើតតារាង `cv_templates`)
- Vercel > Environment Variables៖ ឥតគិតថ្លៃ = `GROQ_API_KEY` (console.groq.com > API Keys, គ្មានកាតធនាគារ) ឬបង់ប្រាក់ = `ANTHROPIC_API_KEY`។ ជម្រើស៖ `AI_PROVIDER` (groq/anthropic), `AI_MODEL` (Groq លំនាំដើម openai/gpt-oss-120b; Anthropic claude-haiku-5-5) រួច Redeploy។ កុំដាក់ Key ក្នុង Code/GitHub
- Admin > "✨ AI បង្កើតម៉ូដែល CV"៖ វាយពិពណ៌នា → AI ស្នើ ៣ ម៉ូដែល → ដាក់ឈ្មោះ ជ្រើស Free/Premium → រក្សាទុក
- api/ai-template.js = ហៅ AI លើ Server (Admin ប៉ុណ្ណោះ) ហើយត្រួតពិនិត្យពណ៌ឱ្យអានបាន; js/aitpl.js = ផ្នែក Browser

## កែម៉ូដែល AI + AI ជួយសរសេរ CV
- Admin > បញ្ជី "ម៉ូដែល AI ដែលបានរក្សាទុក" > **កែ**៖ ប្ដូរឈ្មោះ/Free-Premium/Layout/ពណ៌ ហើយមើលភ្លាមៗ ឬវាយប្រាប់ AI ឱ្យកែ
- ទំព័របំពេញ CV៖ ប៊ូតុង **✨ AI** លើ "ការណែនាំខ្លួន", "បទពិសោធន៍", "ជំនាញ" (ត្រូវ Login; ប៊ូតុង ↶ ត្រឡប់បាន)
- កំណត់ចំនួនដងក្នុងមួយថ្ងៃតាម `AI_DAILY_LIMIT` (លំនាំដើម 10, Admin មិនកំណត់)។ ត្រូវ Run `ai-templates.sql` ម្តងទៀត (បន្ថែមតារាង ai_usage)

## ម៉ូដែល CV ថ្មី ៨ (js/cvx.js)
royal, khmerplain, plain (Free) | pill, slateline, panel, arch, corner (Premium)។ មានផ្នែក ព័ត៌មានផ្ទាល់ខ្លួន (ភេទ ថ្ងៃកំណើត ...), ចំណុចខ្លាំង, ចំណូលចិត្ត, អ្នកធានា, សេចក្តីប្រកាស។ កែ Free/Premium ក្នុង `CV_TEMPLATES` នៃ cvx.js; CSS នៅចុង css/style.css

## Poster + ទាញយក PDF/Word
- ចុចរូបម៉ូដែលក្នុងបញ្ជី → Poster ធំ មានតម្លៃ "ត្រឹមតែ 2$" និង "ទទួលបាន File PDF & Word" (js/shop.js)។ តម្លៃ Premium = តម្លៃផលិតផលដែលលក់ម៉ូដែលនោះ បើគ្មាន = `TPL_PRICE` ក្នុង js/config.js
- ទំព័របំពេញ CV៖ ប៊ូតុង ទាញយក PDF (ជ្រើស Save as PDF) និង ទាញយក Word (.docx បង្កើតក្នុង Browser, js/word.js ផ្ទុក docx@8.5.0 ពី jsDelivr ពេលចុច ត្រូវមានអ៊ីនធឺណិត)

## Admin៖ ទាញយក Poster PNG (js/poster.js)
ចុចរូបម៉ូដែល → Poster → (Admin ឃើញ) កែ "តម្លៃលើ Poster" រួចចុច "⬇ ទាញយក Poster (PNG)" (1500x1250)។ ផ្ទុក html2canvas@1.4.1 ពី jsDelivr ពេលចុច។ ដាក់ `PHONE`/`TELEGRAM_URL` ក្នុង js/config.js ដើម្បីបង្ហាញលើ Poster។

## ទាញចុះដើម្បី Refresh (js/ptr.js)
លើទូរស័ព្ទ ទាញទំព័រចុះពីខាងលើបំផុត → Refresh ទិន្នន័យ (ផលិតផល ម៉ូដែល ការទិញ) ដោយមិនបាត់កន្ត្រក ឬអ្វីដែលកំពុងវាយ។
