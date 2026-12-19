// Login / ចុះឈ្មោះ / ចាកចេញ
function login(){return '<h1>ចូលគណនី</h1><div class="panel" style="max-width:420px"><div class="fld"><label for="em">Email</label><input id="em" type="email" autocomplete="email"></div><div class="fld"><label for="pw">លេខសម្ងាត់ (យ៉ាងតិច ៦ តួ)</label><input id="pw" type="password" autocomplete="current-password"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" onclick="auth(\'in\')">ចូល</button><button class="btn ghost" onclick="auth(\'up\')">ចុះឈ្មោះថ្មី</button></div></div>'}
async function auth(mode){var e=$("em").value.trim(),p=$("pw").value;if(!e||p.length<6)return toast("សូមបំពេញ Email និងលេខសម្ងាត់ ៦ តួឡើង");
var r=mode=="in"?await db.auth.signInWithPassword({email:e,password:p}):await db.auth.signUp({email:e,password:p});
if(r.error)return fail(r.error);if(mode=="up"&&!r.data.session)return toast("សូមបើក Email ដើម្បីបញ្ជាក់គណនី រួចចូលម្តងទៀត");
await refreshUser();toast("បានចូលគណនី");go(S.cart.length?"cart":"shop")}
async function logout(){await db.auth.signOut();S.user=null;S.admin=false;S.orders=[];go("shop")}
