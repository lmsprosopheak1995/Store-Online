// Main៖ Navigation, render និងចាប់ផ្តើមកម្មវិធី
async function go(v){S.view=v;if(v=="orders")await loadOrders();if(S.user&&(v=="orders"||v=="builder"||v=="detail"))await loadPremium();if(v=="admin")await loadAdmin();render();window.scrollTo(0,0)}
function nav(){var t=[["shop","ទំព័រដើម"],["cart","🛒 កន្ត្រក ("+S.cart.length+")"]];
t.push(["builder","បំពេញ CV"]);if(S.user)t.push(["orders","ការទិញរបស់ខ្ញុំ"]);if(S.admin)t.push(["admin","Admin"]);t.push(S.user?["out","ចាកចេញ"]:["login","ចូលគណនី"]);
$("nav").innerHTML=t.map(function(x){return '<button class="'+(S.view==x[0]?"on":"")+'" onclick="'+(x[0]=="out"?"logout()":"go(\'"+x[0]+"\')")+'">'+x[1]+'</button>'}).join("")}
function render(){nav();var v=S.view;
if(v=="admin"&&!S.admin)v=S.view="shop";if((v=="orders"||v=="checkout"||v=="done"||v=="builder")&&!S.user)v=S.view="login";
$("app").innerHTML=({shop:shop,cart:cart,login:login,checkout:checkout,done:done,orders:orders,admin:admin,detail:detail,builder:builder})[v]();if(v=="shop")list();if(v=="builder")cvLive()}
async function init(){
if(CONFIG.SUPABASE_URL.indexOf("YOUR-PROJECT")>=0){$("app").innerHTML='<div class="note">សូមដាក់ SUPABASE_URL និង SUPABASE_ANON_KEY ក្នុង index.html ជាមុនសិន។</div>';return}
db=supabase.createClient(CONFIG.SUPABASE_URL,CONFIG.SUPABASE_ANON_KEY);
await refreshUser();await loadProducts();render();await checkReturn();
db.auth.onAuthStateChange(function(ev){if(ev=="SIGNED_OUT"){S.user=null;S.admin=false}})}
init();
