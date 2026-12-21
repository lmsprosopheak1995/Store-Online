// Main៖ Navigation, render និងចាប់ផ្តើមកម្មវិធី
async function go(v){S.view=v;if(v=="orders")await loadOrders();if(S.user&&(v=="orders"||v=="builder"||v=="detail"))await loadPremium();if(v=="admin")await loadAdmin();render();window.scrollTo(0,0)}
function nav(){var n=S.cart.length,t=[["shop","ទំព័រដើម"],["builder","បំពេញ CV"],["cart","កន្ត្រក"+(n?'<span class="badge">'+n+'</span>':"")]];
if(S.user)t.push(["orders","ការទិញរបស់ខ្ញុំ"]);if(S.admin)t.push(["admin","Admin"]);t.push(S.user?["out","ចាកចេញ"]:["login","ចូលគណនី"]);
$("nav").innerHTML=t.map(function(x){return '<button class="'+(S.view==x[0]?"on":"")+'" onclick="'+(x[0]=="out"?"logout()":"go(\'"+x[0]+"\')")+'">'+x[1]+'</button>'}).join("")}
// រូបតូច CV៖ បង្រួមពី 794px ទៅទំហំប្រអប់
function fitThumbs(){if(!document.querySelectorAll)return;var a=document.querySelectorAll(".thumb");for(var i=0;i<a.length;i++){var w=a[i].clientWidth,n=a[i].firstElementChild;if(n&&w)n.style.transform="scale("+(w/794)+")"}}
function foot(){var y=new Date().getFullYear();
return '<div class="wrap"><div class="fgrid"><div><a class="brand" onclick="go(\'shop\')"><span class="mark">CV</span><span>'+esc(CONFIG.SHOP_NAME)+'</span></a><p>'+esc(CONFIG.TAGLINE)+'</p></div>'+
'<div><h4>ម៉ឺនុយ</h4><a onclick="go(\'shop\')">ទំព័រដើម</a><a onclick="pickCat(CAT_TPL)">ម៉ូដែល CV</a><a onclick="pickCat(\'ទាំងអស់\')">ផលិតផល</a><a onclick="go(\'builder\')">បំពេញ CV</a></div>'+
'<div><h4>ទំនាក់ទំនង</h4>'+(CONFIG.TELEGRAM_URL&&CONFIG.TELEGRAM_URL.indexOf("yourname")<0?'<a href="'+esc(CONFIG.TELEGRAM_URL)+'" target="_blank" rel="noopener">Telegram</a>':"")+(CONFIG.PHONE?'<a>'+esc(CONFIG.PHONE)+'</a>':"")+'</div>'+
'<div><h4>ទូទាត់</h4><a>ABA PayWay · KHQR</a><a>Wing · Pi Pay</a><a>Visa · Mastercard</a></div></div>'+
'<div class="copy">© '+y+' '+esc(CONFIG.SHOP_NAME)+'។ រក្សាសិទ្ធិគ្រប់យ៉ាង។</div></div>'}
function render(){nav();var v=S.view;
if(v=="admin"&&!S.admin)v=S.view="shop";if((v=="orders"||v=="checkout"||v=="done"||v=="builder")&&!S.user)v=S.view="login";
$("app").innerHTML=({shop:shop,cart:cart,login:login,checkout:checkout,done:done,orders:orders,admin:admin,detail:detail,builder:builder})[v]();if(v=="shop")list();if(v=="builder")cvLive();if($("foot"))$("foot").innerHTML=foot();fitThumbs()}
if(window.addEventListener)window.addEventListener("resize",fitThumbs);
async function init(){
document.title=CONFIG.SHOP_NAME;if($("brandname"))$("brandname").textContent=CONFIG.SHOP_NAME;
if(CONFIG.SUPABASE_URL.indexOf("YOUR-PROJECT")>=0){$("app").innerHTML='<div class="note">សូមដាក់ SUPABASE_URL និង SUPABASE_ANON_KEY ក្នុង index.html ជាមុនសិន។</div>';return}
db=supabase.createClient(CONFIG.SUPABASE_URL,CONFIG.SUPABASE_ANON_KEY);
await refreshUser();await loadProducts();await loadCvTemplates();render();await checkReturn();
db.auth.onAuthStateChange(function(ev){if(ev=="SIGNED_OUT"){S.user=null;S.admin=false}})}
init();
