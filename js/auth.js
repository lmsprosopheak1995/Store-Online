// Login / ចុះឈ្មោះ ដោយលេខទូរស័ព្ទ + លេខសម្ងាត់ ៦ ខ្ទង់ (ប្រើ Email provider ឥតគិតថ្លៃ គ្មាន SMS) / ចាកចេញ
S.authMode=S.authMode||"in";
// 012 345 678 -> +85512345678
function normPhone(v){var d=String(v).replace(/\D/g,"");if(d.indexOf("855")==0)d=d.slice(3);else if(d.charAt(0)=="0")d=d.slice(1);
return /^\d{8,9}$/.test(d)?"+855"+d:null}
function login(){var up=S.authMode=="up";
return '<div class="authwrap"><div class="panel authcard"><h1>'+(up?"បង្កើតគណនី":"ចូលគណនី")+'</h1><p class="sub">'+(up?"ចុះឈ្មោះដោយលេខទូរស័ព្ទ និងលេខសម្ងាត់ ៦ ខ្ទង់":"ប្រើលេខទូរស័ព្ទ និងលេខសម្ងាត់ ៦ ខ្ទង់")+'</p>'+
'<div class="fld"><label for="ph">លេខទូរស័ព្ទ</label><input id="ph" type="tel" inputmode="tel" autocomplete="tel" placeholder="012 345 678"></div>'+
'<div class="fld"><label for="pw">លេខសម្ងាត់ ៦ ខ្ទង់</label><input id="pw" type="password" inputmode="numeric" maxlength="6" autocomplete="'+(up?"new-password":"current-password")+'" placeholder="••••••"></div>'+
(up?'<div class="fld"><label for="pw2">បញ្ជាក់លេខសម្ងាត់</label><input id="pw2" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password" placeholder="••••••"></div>':'')+
'<button id="lb" class="btn lg block" onclick="auth()">'+(up?"ចុះឈ្មោះ":"ចូល")+'</button>'+
'<p class="switch">'+(up?"មានគណនីហើយ?":"មិនទាន់មានគណនី?")+' <a href="#" onclick="S.authMode=\''+(up?"in":"up")+'\';render();return false">'+(up?"ចូលគណនី":"ចុះឈ្មោះថ្មី")+'</a></p></div></div>'}
async function auth(){var up=S.authMode=="up",ph=normPhone($("ph").value),p=$("pw").value;
if(!ph)return toast("លេខទូរស័ព្ទមិនត្រឹមត្រូវ (ឧទាហរណ៍ 012 345 678)");
if(!/^\d{6}$/.test(p))return toast("លេខសម្ងាត់ត្រូវមាន ៦ ខ្ទង់ ជាលេខទាំងអស់");
if(up&&p!==$("pw2").value)return toast("លេខសម្ងាត់ទាំងពីរមិនដូចគ្នា");
$("lb").disabled=true;
var em=ph.slice(1)+"@"+CONFIG.PHONE_EMAIL_DOMAIN;
var r=up?await db.auth.signUp({email:em,password:p,options:{data:{phone:ph}}}):await db.auth.signInWithPassword({email:em,password:p});
$("lb").disabled=false;
if(r.error){var m=(r.error.message||"").toLowerCase();
if(m.indexOf("already")>=0)return toast("លេខនេះបានចុះឈ្មោះរួចហើយ សូមចូលគណនី");
if(m.indexOf("invalid login")>=0)return toast("លេខទូរស័ព្ទ ឬលេខសម្ងាត់មិនត្រឹមត្រូវ");
if(m.indexOf("not confirmed")>=0)return toast("ត្រូវបិទ Confirm email ក្នុង Supabase > Authentication > Providers > Email");
if(m.indexOf("invalid")>=0&&m.indexOf("email")>=0)return toast("Supabase មិនទទួល Domain នេះ សូមប្តូរ PHONE_EMAIL_DOMAIN ក្នុង js/config.js");
return fail(r.error)}
if(!r.data.session)return toast("ត្រូវបិទ Confirm email ក្នុង Supabase > Authentication > Providers > Email");
await refreshUser();toast(up?"ចុះឈ្មោះជោគជ័យ":"បានចូលគណនី");go(S.cart.length?"cart":"shop")}
async function logout(){await db.auth.signOut();S.user=null;S.admin=false;S.orders=[];go("shop")}
