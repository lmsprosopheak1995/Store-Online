// ការកំណត់៖ URL/Key របស់ Supabase, ព័ត៌មានទូទាត់, វិធីទូទាត់
var CONFIG={
  SUPABASE_URL:"https://rospgsuwtuhnsrthejcb.supabase.co",
  SUPABASE_ANON_KEY:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvc3Bnc3V3dHVobnNydGhlamNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2Mjk3MTQsImV4cCI6MjExMzIwNTcxNH0.pQAAWIwD4tFN834FwhhBHrpNgJKxvkeeO26d7kDIio4",   // ប្រើតែ anon/publishable key ប៉ុណ្ណោះ មិនមែន service_role
  PHONE_EMAIL_DOMAIN:"gmail.com",   // លេខទូរស័ព្ទប្តូរជា Email ក្នុង (ឧ. 855966667292@phone.shop) ឥតគិតថ្លៃ គ្មាន SMS
  SHOP_NAME:"ហាងឌីជីថល",
  TAGLINE:"គំរូ CV និងឯកសារឌីជីថល ទាញយកភ្លាម",
  TELEGRAM_URL:"https://t.me/yourname",   // ដូរជា Telegram របស់អ្នក
  TPL_PRICE:2,                       // តម្លៃម៉ូដែល Premium (USD) ដែលបង្ហាញលើបង្ហោះ ប្រសិនបើមិនទាន់មានផលិតផលលក់ម៉ូដែលនោះ
  PHONE:"",                          // លេខទូរស័ព្ទ (ទុកទទេបើមិនបង្ហាញ)
  PAY_NOTE:"ផ្ទេរទៅគណនី ABA: 000 000 000 (ឈ្មោះគណនី) ហើយផ្ញើវិក្កយបត្រតាម Telegram: @yourname"
};
var METHODS=[["payway","ABA PayWay (ABA Pay, KHQR, Wing, Pi Pay, កាតធនាគារ)"],["manual","ផ្ទេរប្រាក់ដោយដៃ (រង់ចាំអនុម័ត)"]];
