// ការកំណត់៖ URL/Key របស់ Supabase, ព័ត៌មានទូទាត់, វិធីទូទាត់
var CONFIG={
  SUPABASE_URL:"https://YOUR-PROJECT.supabase.co",
  SUPABASE_ANON_KEY:"YOUR-ANON-PUBLIC-KEY",   // ប្រើតែ anon/publishable key ប៉ុណ្ណោះ មិនមែន service_role
  PAY_NOTE:"ផ្ទេរទៅគណនី ABA: 000 000 000 (ឈ្មោះគណនី) ហើយផ្ញើវិក្កយបត្រតាម Telegram: @yourname"
};
var METHODS=[["aba","ABA / KHQR"],["wing","Wing / Pi Pay"],["card","កាតធនាគារ"],["manual","ផ្ទេរប្រាក់ដោយដៃ"]];
