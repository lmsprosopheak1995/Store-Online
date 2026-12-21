// Admin៖ បន្ថែម/លាក់ផលិតផល អាប់ឡូតឯកសារ និងរូបមើលជាមុន អនុម័តការទូទាត់ ផ្ញើ CV ដែលធ្វើរួច
async function upFile(bucket,f){
var ext=(f.name.split(".").pop()||"bin").replace(/[^a-zA-Z0-9]/g,"").slice(0,8)||"bin";
var path=Date.now()+"-"+Math.random().toString(36).slice(2,8)+"."+ext;
var u=await db.storage.from(bucket).upload(path,f);if(u.error)throw u.error;return path}
function infoHtml(o){var d=o.service_info;if(!d)return "";
return '<div class="infobox"><div><b>ម៉ូដែល CV</b><br>'+esc(cvTplName(d.template))+'</div>'+CV_FIELDS.map(function(f){return d[f[0]]?'<div><b>'+esc(f[1].split(" (")[0])+'</b><br>'+esc(d[f[0]]).replace(/\n/g,"<br>")+'</div>':""}).join("")+
'<button class="btn ghost sm" onclick="openInBuilder('+o.id+')">បើកជា CV (រក្សាទុក PDF)</button></div>'}
function svcRows(o){return o.order_items.filter(function(i){return i.service}).map(function(i){
return '<div class="line"><span class="grow">'+esc((i.products||{}).name)+' - '+(i.delivered_path?'<span class="tag paid">បានផ្ញើ CV</span>':'<span class="tag pending">ត្រូវធ្វើ CV</span>')+'</span><input type="file" id="dl'+i.id+'"><button class="btn sm" onclick="deliver('+i.id+')">ផ្ញើ CV</button></div>'}).join("")}
function admin(){
return '<h1>Admin</h1><div class="panel"><h2>ការជូនដំណឹង Telegram</h2><p class="sub">ទទួលសារពេលមានការបញ្ជាទិញថ្មី និងពេលទូទាត់ជោគជ័យតាម ABA PayWay។</p><button class="btn ghost" onclick="testTg()">ផ្ញើសារសាកល្បង</button></div><div class="panel"><h2>បន្ថែមផលិតផល</h2>'+
'<div class="tools"><input id="an" placeholder="ឈ្មោះផលិតផល" style="flex:2 1 200px"><input id="ap" type="number" min="0" step="0.5" placeholder="តម្លៃ $ (0 = Free)" style="width:110px"><input id="ac" placeholder="ប្រភេទ" style="width:130px"><input id="ai" value="📦" style="width:70px" aria-label="Emoji"></div>'+
'<div class="fld"><label for="ad">ពិពណ៌នា</label><textarea id="ad" rows="3"></textarea></div>'+
'<div class="tools"><input id="asp" type="number" min="0" step="0.5" placeholder="តម្លៃសេវា Admin ធ្វើ CV ឱ្យ $ (ទទេ = គ្មានសេវា)" style="flex:1 1 260px"><label class="svc"><input type="checkbox" id="abd"> មាន Form បំពេញ CV ក្នុងវេបសាយ</label><label class="svc"><input type="checkbox" id="agp"> ★ ជា Premium Pass (ទិញម្តង ប្រើម៉ូដែល Premium ទាំងអស់)</label><label class="svc">បើកម៉ូដែលតែមួយ៖ <select id="aut"><option value="">- គ្មាន -</option>'+CV_TEMPLATES.filter(function(t){return t[2]=="premium"}).map(function(t){return '<option value="'+t[0]+'">'+esc(t[1])+' ★</option>'}).join("")+'</select></label></div>'+
'<div class="tools"><label class="svc">ឯកសារផលិតផល៖ <input id="af" type="file"></label><label class="svc">រូបមើលជាមុន៖ <input id="apv" type="file" accept="image/*"></label></div>'+
'<button id="ab" class="btn" onclick="addP()">បន្ថែម និងអាប់ឡូត</button></div>'+
'<div class="panel scroll"><h2>ផលិតផល ('+S.products.length+')</h2><table>'+S.products.map(function(p){return '<tr><td>'+esc(p.icon)+'</td><td>'+esc(p.name)+'</td><td>'+(Number(p.price)===0?"Free":money(p.price))+(p.service_price!=null?'<br><span class="cat">សេវា +'+money(p.service_price)+'</span>':"")+(p.grants_premium?'<br><span class="tag premium">Premium Pass ★</span>':"")+(p.unlocks_template?'<br><span class="tag premium">បើកម៉ូដែល '+esc(cvTplName(p.unlocks_template))+' ★</span>':"")+'</td><td>'+(p.file_path?"មានឯកសារ":"គ្មានឯកសារ")+(p.preview_path?" / មានរូប":"")+'</td><td><button class="btn ghost sm" onclick="delP('+p.id+')">លាក់</button></td></tr>'}).join("")+'</table></div>'+
'<div class="panel scroll"><h2>ការបញ្ជាទិញ ('+S.adminOrders.length+')</h2>'+(S.adminOrders.length?'<table>'+S.adminOrders.map(function(o){
var hasSvc=o.order_items.some(function(i){return i.service});
return '<tr><td>#'+o.id+'</td><td>'+esc(o.name)+'<br><span class="cat">'+esc(o.contact)+' / '+esc(o.method)+'</span></td><td>'+money(o.total)+'</td><td><span class="tag '+o.status+'">'+(o.status=="paid"?"បានបង់":"រង់ចាំ")+'</span></td><td>'+(o.status=="pending"?'<button class="btn sm" onclick="approve('+o.id+')">អនុម័ត</button>':"")+'</td></tr>'+
(hasSvc?'<tr><td colspan="5"><details><summary><b>សេវា Admin ធ្វើ CV ឱ្យ</b></summary>'+infoHtml(o)+svcRows(o)+'</details></td></tr>':"")}).join("")+'</table>':'<div class="empty">មិនទាន់មានការបញ្ជាទិញ។</div>')+'</div>'}
async function addP(){
var n=$("an").value.trim(),p=parseFloat($("ap").value);if(!n||isNaN(p))return toast("សូមបំពេញឈ្មោះ និងតម្លៃ");
var spv=$("asp").value.trim(),sp=spv===""?null:parseFloat(spv);if(sp!==null&&isNaN(sp))return toast("តម្លៃសេវាមិនត្រឹមត្រូវ");
$("ab").disabled=true;
try{
var f=$("af").files[0],pv=$("apv").files[0];
var path=f?await upFile("products",f):null,prev=pv?await upFile("previews",pv):null;
var cols=["#cfe0ff","#ffe3a8","#d5f1e3","#f9d4dc","#e3d8f7","#ffd9c2"];
var r=await db.from("products").insert({name:n,price:p,category:$("ac").value.trim()||"ផ្សេងៗ",icon:$("ai").value.trim()||"📦",color:cols[S.products.length%6],file_path:path,preview_path:prev,description:$("ad").value.trim()||null,service_price:sp,has_builder:$("abd").checked,grants_premium:$("agp").checked,unlocks_template:$("aut").value||null});
if(r.error)throw r.error;
await loadProducts();toast("បានបន្ថែមផលិតផល");render()}catch(e){$("ab").disabled=false;fail(e)}}
async function delP(id){var r=await db.from("products").update({active:false}).eq("id",id);if(r.error)return fail(r.error);await loadProducts();render()}
async function approve(id){var r=await db.from("orders").update({status:"paid"}).eq("id",id);if(r.error)return fail(r.error);toast("បានអនុម័ត");await loadAdmin();render()}
async function deliver(itemId){var f=$("dl"+itemId).files[0];if(!f)return toast("សូមជ្រើសឯកសារ CV ជាមុន");
try{var path=await upFile("products",f);var r=await db.from("order_items").update({delivered_path:path}).eq("id",itemId);if(r.error)throw r.error;
toast("បានផ្ញើ CV ទៅអតិថិជន");await loadAdmin();render()}catch(e){fail(e)}}
