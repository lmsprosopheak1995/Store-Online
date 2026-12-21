// ហាង៖ បញ្ជីផលិតផល ស្វែងរក តម្រង (ប្រភេទ + Free/Premium) និងដាក់ក្នុងកន្ត្រក
S.tier=S.tier||"all";
function isFree(p){return Number(p.price)===0}
function tierTag(p){if(p.grants_premium)return '<span class="tag premium">PREMIUM PASS ★</span>';return isFree(p)?'<span class="tag free">FREE</span>':'<span class="tag premium">PREMIUM</span>'}
function shop(){
var cats=["ទាំងអស់"].concat(S.products.map(function(p){return p.category}).filter(function(c,i,a){return a.indexOf(c)==i}));
var tiers=[["all","ទាំងអស់"],["free","Free"],["premium","Premium"]];
return '<h1>ផលិតផលឌីជីថល</h1><p class="sub">Free ទាញយកភ្លាម (ចូលគណនី) ឯ Premium ទិញហើយទាញយកភ្លាម គ្មានការដឹកជញ្ជូន។</p><div class="tools"><input placeholder="ស្វែងរកផលិតផល..." value="'+esc(S.q)+'" oninput="S.q=this.value;list()">'+
tiers.map(function(t){return '<button class="chip '+(S.tier==t[0]?"on":"")+'" data-t="'+t[0]+'" onclick="S.tier=this.dataset.t;render()">'+t[1]+'</button>'}).join("")+'</div>'+
'<div class="tools">'+cats.map(function(c){return '<button class="chip '+(S.cat==c?"on":"")+'" data-c="'+esc(c)+'" onclick="S.cat=this.dataset.c;render()">'+esc(c)+'</button>'}).join("")+'</div><div id="plist"></div>'}
function list(){
var l=S.products.filter(function(p){return(S.cat=="ទាំងអស់"||p.category==S.cat)&&(S.tier=="all"||(S.tier=="free")==isFree(p))&&p.name.toLowerCase().indexOf(S.q.toLowerCase())>=0});
$("plist").innerHTML=!l.length?'<div class="empty">រកមិនឃើញផលិតផល។</div>':'<div class="grid">'+l.map(function(p){var inC=S.cart.indexOf(p.id)>=0;
return '<div class="card"><div class="cover" style="background:'+esc(p.color)+'" onclick="showDetail('+p.id+')">'+(p.preview_path?'<img src="'+esc(pubUrl(p.preview_path))+'" alt="">':esc(p.icon))+'</div><div class="body"><div class="name">'+esc(p.name)+'</div><div class="cat">'+esc(p.category)+' '+tierTag(p)+'</div><div class="row"><span class="price">'+(isFree(p)?"Free":money(p.price))+'</span><span style="display:flex;gap:4px">'+
'<button class="btn ghost sm" onclick="showDetail('+p.id+')">មើល</button>'+
(isFree(p)?'<button class="btn sm" onclick="freeDownload('+p.id+')">ទាញយក</button>':(inC?'<button class="btn ghost sm" onclick="go(\'cart\')">ក្នុងកន្ត្រក</button>':'<button class="btn sm" onclick="add('+p.id+')">ទិញ</button>'))+'</span></div></div></div>'}).join("")+'</div>'}
// Free៖ ទាញយកភ្លាម (ត្រូវចូលគណនី) Server ផ្ទៀងផ្ទាត់ថាតម្លៃ = 0 ពិតមែន
function freeDownload(id){var p=prod(id);if(!p)return;
if(!p.file_path)return toast("ផលិតផលនេះមិនទាន់មានឯកសារ");
if(!S.user){toast("សូមចូលគណនីជាមុន ដើម្បីទាញយក Free");return go("login")}
download(p.file_path)}
function add(id){if(S.cart.indexOf(id)<0)S.cart.push(id);saveCart();toast("បានដាក់ក្នុងកន្ត្រក");nav();if(S.view=="shop")list();else render()}
// ផលិតផល Free ដែលមានសេវា Admin ធ្វើឱ្យ៖ ដាក់ក្នុងកន្ត្រកជាមួយសេវា (គិតតែតម្លៃសេវា)
function addSvc(id){if(S.cart.indexOf(id)<0)S.cart.push(id);if(S.service.indexOf(id)<0)S.service.push(id);saveCart();toast("បានដាក់សេវាក្នុងកន្ត្រក");go("cart")}
function rm(id){S.cart=S.cart.filter(function(x){return x!=id});S.service=S.service.filter(function(x){return x!=id});saveCart();render()}
