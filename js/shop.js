// ហាង៖ ទំព័រដើម (Hero, ម៉ូដែល CV, ផលិតផល), តម្រង Free/Premium, កន្ត្រក
S.tier=S.tier||"all";
function isFree(p){return Number(p.price)===0}
function tierTag(p){if(p.grants_premium)return '<span class="tag premium">PREMIUM PASS ★</span>';return isFree(p)?'<span class="tag free">FREE</span>':'<span class="tag premium">PREMIUM</span>'}
function icon(n){var p={dl:'<path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'}[n];
return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
// រូបតូចនៃ CV (ពេញទំហំ 794px ហើយបង្រួមដោយ fitThumbs)
function thumb(id,cls,extra){return '<div class="thumb '+(cls||"")+'"'+(extra||"")+'><div class="tin">'+cvHtml(CV_SAMPLE,id)+'</div></div>'}
function useTpl(id){S.cvTpl=id;try{localStorage.setItem("cvtpl",id)}catch(e){}if(!S.user)toast("សូមចូលគណនី (ឥតគិតថ្លៃ) ដើម្បីបំពេញ CV");go("builder")}
function toSection(id){var run=function(){var e=$(id);if(e)e.scrollIntoView({behavior:"smooth",block:"start"})};if(S.view!="shop")go("shop").then(run);else run()}

function hero(){
return '<section class="hero"><div><span class="eyebrow">គំរូ CV ជំនាញ សម្រាប់អ្នកស្វែងរកការងារ</span><h1>បង្កើត CV ដ៏ស្អាត ក្នុងរយៈពេលប៉ុន្មាននាទី</h1>'+
'<p>ជ្រើសម៉ូដែល បំពេញព័ត៌មាន មើលលទ្ធផលភ្លាមៗ រួចរក្សាទុកជា PDF។ ចង់បានលឿន ឱ្យ Admin ធ្វើឱ្យទាំងស្រុងក៏បាន។</p>'+
'<div class="cta"><button class="btn gold lg" onclick="useTpl(\'slate\')">ចាប់ផ្តើមបំពេញ CV (Free)</button><button class="btn light lg" onclick="pickCat(CAT_TPL)">មើលម៉ូដែលទាំងអស់</button></div>'+
'<div class="stats"><div><b>'+CV_TEMPLATES.length+'</b><span>ម៉ូដែល CV</span></div><div><b>Free</b><span>ចាប់ផ្តើមបានភ្លាម</span></div><div><b>KHQR</b><span>ទូទាត់ងាយស្រួល</span></div></div></div>'+
'<div class="stack">'+thumb("slate","s1")+thumb("ruby","s2")+thumb("side","s3")+'</div></section>'}
function feats(){var f=[["dl","ទាញយកភ្លាម","ទិញហើយទាញយកឯកសារភ្លាមៗ គ្មានការដឹកជញ្ជូន"],["pen","បំពេញលើវេបសាយ","មើលលទ្ធផលភ្លាមៗ និងរក្សាទុកជា PDF"],["shield","ទូទាត់សុវត្ថិភាព","ABA PayWay, KHQR, Wing, Pi Pay, កាតធនាគារ"],["user","Admin ធ្វើ CV ឱ្យ","ផ្ញើព័ត៌មាន ទទួលបាន CV ជំនាញដែលរួចរាល់"]];
return '<section class="feats">'+f.map(function(x){return '<div class="feat"><div class="ic">'+icon(x[0])+'</div><div><b>'+x[1]+'</b><span>'+x[2]+'</span></div></div>'}).join("")+'</section>'}
// តម្លៃម៉ូដែល៖ Free = 0 | មានផលិតផលលក់ម៉ូដែលនេះ = តម្លៃផលិតផល | ក្រៅពីនេះ = CONFIG.TPL_PRICE (លំនាំដើម 2)
// រូបតូចរបស់ផលិតផល៖ ប្រើរូបមើលជាមុន (preview) បើមាន បើមិនដូច្នេះប្រើ emoji
function pthumb(p,sm){return p.preview_path?'<img class="pth'+(sm?' sm':'')+'" src="'+esc(pubUrl(p.preview_path))+'" alt="" loading="lazy">':'<span class="pico">'+esc(p.icon)+'</span>'}
function tplPrice(t){if(t[2]!="premium")return 0;var tp=tplProduct(t[0]);return tp?Number(tp.price):Number(CONFIG.TPL_PRICE||2)}
function priceTxt(n){return n?(n%1?n.toFixed(2):n)+"$":"Free"}
var PDF_IC='<svg viewBox="0 0 40 48"><path d="M4 2h22l10 10v34H4z" fill="#e53935"/><path d="M26 2v10h10z" fill="#ffcdd2"/><text x="20" y="35" font-size="11" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial">PDF</text></svg>';
var WORD_IC='<svg viewBox="0 0 40 48"><path d="M4 2h22l10 10v34H4z" fill="#1e63d6"/><path d="M26 2v10h10z" fill="#bbd3fa"/><text x="20" y="34" font-size="18" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial">W</text></svg>';
function galleryCard(t){var prem=t[2]=="premium",own=prem&&(cvOwned(t[0])||S.admin),pr=tplPrice(t);
return '<div class="gcard"><div class="thumb" onclick="showTplPoster(\''+t[0]+'\')"><div class="tin">'+cvHtml(CV_SAMPLE,t[0])+'</div>'+(prem?'<span class="corner">★ PREMIUM</span>':'<span class="corner free">FREE</span>')+'</div>'+
'<div class="gname">'+esc(t[1])+(own?' <span class="tag paid">✓ បានបើក</span>':"")+'</div><div class="gprice"><b>'+priceTxt(pr)+'</b><span>PDF + Word</span></div>'+
'<button class="btn ghost sm" onclick="useTpl(\''+t[0]+'\')">ប្រើម៉ូដែលនេះ</button></div>'}
// បង្ហាញម៉ូដែលជា "Poster" (មើលធំ + តម្លៃ + ទទួលបាន PDF & Word)
function showTplPoster(id){var t=cvTpl(id);if(!t)return;var pr=tplPrice(t),prem=t[2]=="premium",own=!prem||cvOwned(id)||S.admin||S.premium,tp=prem?tplProduct(id):null,ps=prem?passProduct():null;
var btns='<button class="btn gold lg" onclick="closePoster();useTpl(\''+id+'\')">'+(own?"ប្រើម៉ូដែលនេះ":"សាកមើលជាមុន")+'</button>';
if(prem&&!own){if(tp)btns+='<button class="btn light lg" onclick="closePoster();showDetail('+tp.id+')">ទិញម៉ូដែលនេះ ('+priceTxt(Number(tp.price))+')</button>';if(ps)btns+='<button class="btn light lg" onclick="closePoster();showDetail('+ps.id+')">Premium Pass ('+priceTxt(Number(ps.price))+')</button>'}
var h='<div class="pov" id="pov" onclick="if(event.target.id==\'pov\')closePoster()"><div class="poster" role="dialog" aria-label="'+esc(t[1])+'"><button class="pclose" onclick="closePoster()" aria-label="បិទ">✕</button>'+
'<div class="pl"><div class="thumb"><div class="tin">'+cvHtml(CV_SAMPLE,id)+'</div></div></div><div class="pr"><div class="pn">'+esc(t[1])+'</div>'+
'<div class="pp" id="ppl">'+(pr?"តម្លៃត្រឹមតែ":"ឥតគិតថ្លៃ")+'</div><div class="pm" id="ppm"'+(pr?"":' style="display:none"')+'>'+(pr?priceTxt(pr):"")+'</div>'+
'<div class="pbox"><b>ទទួលបាន File PDF &amp; Word</b><div class="pf"><i>'+PDF_IC+'</i><span>+</span><i>'+WORD_IC+'</i></div><div class="pu">• ធ្វើលឿនរហ័ស &nbsp; • តម្លៃសមរម្យ</div></div><div class="pa">'+btns+'</div>'+(S.admin?'<div class="padm"><label>តម្លៃលើ Poster ($) <input id="ppin" type="number" min="0" step="0.5" value="'+pr+'" oninput="posterPrice()"></label><button class="btn light" id="pdl" onclick="posterPng(\''+id+'\')">⬇ ទាញយក Poster (PNG)</button></div>':"")+'</div></div></div>';
var d=document.createElement("div");d.id="povwrap";d.innerHTML=h;document.body.appendChild(d);lockBody(true);fitThumbs();document.addEventListener("keydown",posterKey)}
function posterKey(e){if(e.key=="Escape")closePoster()}
// ล็อกหน้าខាងក្រោយ (ដំណើរការលើ iPhone/Android) ហើយស្តារទីតាំងស្រូលវិញពេលបិទ
function lockBody(on){var b=document.body;if(on){if(b.dataset.lock)return;S._sy=window.scrollY||0;b.dataset.lock="1";b.style.position="fixed";b.style.top="-"+S._sy+"px";b.style.left="0";b.style.right="0";b.style.width="100%"}
else if(b.dataset.lock){delete b.dataset.lock;b.style.position="";b.style.top="";b.style.left="";b.style.right="";b.style.width="";window.scrollTo(0,S._sy||0)}}
function closePoster(){var d=$("povwrap");if(d)d.remove();lockBody(false);document.removeEventListener("keydown",posterKey)}
function steps(){return '<section class="sec"><div class="sech"><h2 class="sh">ដំណើរការ ៣ ជំហាន</h2></div><div class="steps">'+
'<div><i>1</i><b>ជ្រើសម៉ូដែល</b><span>ជ្រើសពី Free ឬ Premium តាមចិត្ត</span></div>'+
'<div><i>2</i><b>បំពេញព័ត៌មាន</b><span>វាយខ្លួនឯង ឬឱ្យ Admin ធ្វើឱ្យ</span></div>'+
'<div><i>3</i><b>ទាញយក PDF</b><span>រក្សាទុកជា PDF ភ្លាមៗ</span></div></div></section>'}
var CAT_TPL="ម៉ូដែល CV";
function pickCat(c){S.cat=c;S.tier="all";S.q="";if(S.view!="shop")go("shop").then(function(){toSection("catalog")});else{render();toSection("catalog")}}
function clearFilter(){S.cat="ទាំងអស់";S.tier="all";S.q="";render()}
function shop(){
var cats=["ទាំងអស់",CAT_TPL].concat(S.products.map(function(p){return p.category}).filter(function(c,i,a){return c&&c!=CAT_TPL&&a.indexOf(c)==i}));
var tiers=[["all","ទាំងអស់"],["free","Free"],["premium","Premium"]];
return hero()+feats()+
'<section class="sec" id="catalog"><div class="sech"><h2 class="sh">ម៉ូដែល CV និងផលិតផល</h2><p class="sub">ជ្រើសម៉ូដែល CV ដើម្បីបំពេញលើវេបសាយ ឬទិញឯកសារឌីជីថល។ ★ ជា Premium (បង់ម្តង ឬទិញម្តងមួយៗ)។ Free ទាញយកភ្លាមពេលចូលគណនី។</p></div>'+
'<div class="filters"><input class="fsearch" type="search" aria-label="ស្វែងរក" placeholder="ស្វែងរក..." value="'+esc(S.q)+'" oninput="S.q=this.value;list()"><div class="seg" role="group" aria-label="ប្រភេទតម្លៃ">'+
tiers.map(function(t){return '<button class="'+(S.tier==t[0]?"on":"")+'" data-t="'+t[0]+'" onclick="S.tier=this.dataset.t;render()">'+t[1]+'</button>'}).join("")+'</div></div>'+
'<div class="tools cats">'+cats.map(function(c){return '<button class="chip '+(S.cat==c?"on":"")+'" data-c="'+esc(c)+'" onclick="S.cat=this.dataset.c;render()">'+esc(c)+'</button>'}).join("")+'</div><div id="plist"></div></section>'+steps()}
function productCard(p){var inC=S.cart.indexOf(p.id)>=0;
return '<div class="card"><div class="cover" style="background:'+esc(p.color)+'" onclick="showDetail('+p.id+')">'+(p.preview_path?'<img src="'+esc(pubUrl(p.preview_path))+'" alt="">':esc(p.icon))+'</div><div class="body"><div class="name">'+esc(p.name)+'</div><div class="cat">'+esc(p.category)+' '+tierTag(p)+'</div><div class="row"><span class="price">'+(isFree(p)?"Free":money(p.price))+'</span><span style="display:flex;gap:4px">'+
'<button class="btn ghost sm" onclick="showDetail('+p.id+')">មើល</button>'+
(isFree(p)?'<button class="btn sm" onclick="freeDownload('+p.id+')">ទាញយក</button>':(inC?'<button class="btn ghost sm" onclick="go(\'cart\')">ក្នុងកន្ត្រក</button>':'<button class="btn sm" onclick="add('+p.id+')">ទិញ</button>'))+'</span></div></div></div>'}
function list(){var q=S.q.toLowerCase(),showT=S.cat=="ទាំងអស់"||S.cat==CAT_TPL,showP=S.cat!=CAT_TPL;
var tp=showT?CV_TEMPLATES.filter(function(t){return(S.tier=="all"||t[2]==S.tier)&&t[1].toLowerCase().indexOf(q)>=0}):[];
var pr=showP?S.products.filter(function(p){return(S.cat=="ទាំងអស់"||p.category==S.cat)&&(S.tier=="all"||(S.tier=="free")==isFree(p))&&p.name.toLowerCase().indexOf(q)>=0}):[];
var both=tp.length&&pr.length,h="";
if(tp.length)h+='<div id="gallery" class="grp">'+(both?'<h3 class="gh">ម៉ូដែល CV <span>'+tp.length+'</span></h3>':"")+'<div class="gal">'+tp.map(galleryCard).join("")+'</div></div>';
if(pr.length)h+='<div class="grp">'+(both?'<h3 class="gh">ឯកសារឌីជីថល <span>'+pr.length+'</span></h3>':"")+'<div class="grid">'+pr.map(productCard).join("")+'</div></div>';
$("plist").innerHTML=h||'<div class="empty">រកមិនឃើញលទ្ធផល។<br><button class="btn ghost sm" style="margin-top:10px" onclick="clearFilter()">សម្អាតតម្រង</button></div>';fitThumbs()}
// Free៖ ទាញយកភ្លាម (ត្រូវចូលគណនី) Server ផ្ទៀងផ្ទាត់ថាតម្លៃ = 0 ពិតមែន
function freeDownload(id){var p=prod(id);if(!p)return;
if(!p.file_path)return toast("ផលិតផលនេះមិនទាន់មានឯកសារ");
if(!S.user){toast("សូមចូលគណនីជាមុន ដើម្បីទាញយក Free");return go("login")}
download(p.file_path)}
function add(id){if(S.cart.indexOf(id)<0)S.cart.push(id);saveCart();toast("បានដាក់ក្នុងកន្ត្រក");nav();if(S.view=="shop")list();else render()}
// ផលិតផល Free ដែលមានសេវា Admin ធ្វើឱ្យ៖ ដាក់ក្នុងកន្ត្រកជាមួយសេវា (គិតតែតម្លៃសេវា)
function addSvc(id){if(S.cart.indexOf(id)<0)S.cart.push(id);if(S.service.indexOf(id)<0)S.service.push(id);saveCart();toast("បានដាក់សេវាក្នុងកន្ត្រក");go("cart")}
function rm(id){S.cart=S.cart.filter(function(x){return x!=id});S.service=S.service.filter(function(x){return x!=id});saveCart();render()}
