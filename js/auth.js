// Login / ចុះឈ្មោះ ដោយលេខទូរស័ព្ទ + លេខសម្ងាត់ ៦ ខ្ទង់ / ចាកចេញ
S.authMode=S.authMode||"in";
// 012 345 678 -> +85512345678
function normPhone(v){var d=String(v).replace(/\D/g,"");if(d.indexOf("855")==0)d=d.slice(3);else if(d.charAt(0)=="0")d=d.slice(1);
return /^\d{8,9}$/.test(d)?"+855"+d:null}
function login(){var up=S.authMode=="up";
return '<h1>'+(up?"ចុះឈ្មោះថ្មី":"ចូលគណនី")+'</h1><div class="panel" style="max-width:420px">'+
'<div class="fld"><label for="ph">លេខទូរស័ព្ទ</label><input id="ph" type="tel" inputmode="tel" autocomplete="tel" placeholder="012 345 678"></div>'+
'<div class="fld"><label for="pw">លេខសម្ងាត់ ៦ ខ្ទង់</label><input id="pw" type="password" inputmode="numeric" maxlength="6" autocomplete="'+(up?"new-password":"current-password")+'"></div>'+
(up?'<div class="fld"><label for="pw2">បញ្ជាក់លេខសម្ងាត់ ៦ ខ្ទង់</label><input id="pw2" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></div>':'')+
'<div style="display:flex;gap:8px;flex-wrap:wrap"><button id="lb" class="btn" onclick="auth()">'+(up?"ចុះឈ្មោះ":"ចូល")+'</button><button class="btn ghost" onclick="S.authMode=\''+(up?"in":"up")+'\';render()">'+(up?"មានគណនីហើយ? ចូល":"ចុះឈ្មោះថ្មី")+'</button></div></div>'}
async function auth(){var up=S.authMode=="up",ph=normPhone($("ph").value),p=$("pw").value;
if(!ph)return toast("លេខទូរស័ព្ទមិនត្រឹមត្រូវ (ឧទាហរណ៍ 012 345 678)");
if(!/^\d{6}$/.test(p))return toast("លេខសម្ងាត់ត្រូវមាន ៦ ខ្ទង់ ជាលេខទាំងអស់");
if(up&&p!==$("pw2").value)return toast("លេខសម្ងាត់ទាំងពីរមិនដូចគ្នា");
$("lb").disabled=true;
var r=up?await db.auth.signUp({phone:ph,password:p}):await db.auth.signInWithPassword({phone:ph,password:p});
$("lb").disabled=false;
if(r.error){var m=r.error.message||"";
if(m.indexOf("Phone signups are disabled")>=0)return toast("Admin ត្រូវបើក Phone ក្នុង Supabase > Authentication > Providers សិន");
if(m.indexOf("sending")>=0&&m.indexOf("sms")>=0)return toast("ត្រូវបិទ Phone confirmations ក្នុង Supabase Providers > Phone");
if(m.indexOf("already")>=0)return toast("លេខនេះបានចុះឈ្មោះរួចហើយ សូមចូលគណនី");
return fail(r.error)}
if(!r.data.session)return toast("គណនីត្រូវការបញ្ជាក់ SMS ដែលមិនទាន់បើក សូមបិទ Phone confirmations ក្នុង Supabase");
await refreshUser();toast(up?"ចុះឈ្មោះជោគជ័យ":"បានចូលគណនី");go(S.cart.length?"cart":"shop")}
async function logout(){await db.auth.signOut();S.user=null;S.admin=false;S.orders=[];go("shop")}
