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
| Login / ចុះឈ្មោះ | js/auth.js |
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
