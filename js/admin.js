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
var PDFJS="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/";
function loadPdfJs(){if(window.pdfjsLib)return Promise.resolve();
return new Promise(function(ok,no){var sc=document.createElement("script");sc.src=PDFJS+"pdf.min.js";sc.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+"pdf.worker.min.js";ok()};sc.onerror=function(){no(new Error("pdfjs"))};document.head.appendChild(sc)})}
function showFile(inp,text,thumbUrl){var l=inp.parentNode,sp=l.querySelector("span"),im=l.querySelector("img");sp.textContent=text;l.classList.toggle("has",!!text&&text.indexOf("មិនទាន់")!=0);
if(thumbUrl){if(!im){im=document.createElement("img");im.alt="";l.insertBefore(im,l.firstChild)}im.src=thumbUrl}else if(im)im.remove()}
function setPreview(file,auto){var inp=$("apv");try{var dt=new DataTransfer();dt.items.add(file);inp.files=dt.files}catch(e){return}
showFile(inp,(auto?"បង្កើតស្វ័យប្រវត្តិ · ":"")+file.name,URL.createObjectURL(file))}
async function autoPreview(f){var inp=$("apv"),n=f.name.replace(/\.[^.]+$/,"");
try{
if(f.type.indexOf("image/")==0){setPreview(new File([f],n+"-preview."+(f.type.split("/")[1]||"png"),{type:f.type}),true);return}
if(f.type=="application/pdf"||/\.pdf$/i.test(f.name)){
showFile(inp,"កំពុងបង្កើតរូបមើលជាមុន...");await loadPdfJs();
var pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise,pg=await pdf.getPage(1),v0=pg.getViewport({scale:1}),sc=Math.min(2,900/v0.width),v=pg.getViewport({scale:sc}),cv=document.createElement("canvas");
cv.width=v.width;cv.height=v.height;var ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,cv.height);
await pg.render({canvasContext:ctx,viewport:v}).promise;
var blob=await new Promise(function(r){cv.toBlob(r,"image/jpeg",0.88)});
setPreview(new File([blob],n+"-preview.jpg",{type:"image/jpeg"}),true);return}
showFile(inp,"ប្រភេទឯកសារនេះបង្កើតរូបស្វ័យប្រវត្តិមិនបាន សូមជ្រើសរូបដោយខ្លួនឯង")
}catch(e){showFile(inp,"បង្កើតរូបស្វ័យប្រវត្តិមិនបាន សូមជ្រើសរូបដោយខ្លួនឯង")}}
function fileName(i){var f=i.files[0];
if(i.id=="af"){showFile(i,f?f.name:"មិនទាន់ជ្រើស (ទាញយកបន្ទាប់ពីទិញ)");if(f)autoPreview(f);return}
if(f)showFile(i,f.name,URL.createObjectURL(f));else showFile(i,"មិនទាន់ជ្រើស (JPG, PNG)")}
function admin(){
return '<h1>Admin</h1><div class="panel"><h2>ការជូនដំណឹង Telegram</h2><p class="sub">ទទួលសារពេលមានការបញ្ជាទិញថ្មី និងពេលទូទាត់ជោគជ័យតាម ABA PayWay។</p><button class="btn ghost" onclick="testTg()">ផ្ញើសារសាកល្បង</button></div>'+aiPanel()+'<div class="panel"><h2>បន្ថែមផលិតផល</h2>'+
'<fieldset class="fgroup"><legend>ព័ត៌មានទូទៅ</legend><div class="afm">'+
'<div class="fld span2"><label for="an">ឈ្មោះផលិតផល</label><input id="an" placeholder="ឧ. CV ម៉ូដែលទំនើប (Word)"></div>'+
'<div class="fld"><label for="ap">តម្លៃ ($)</label><input id="ap" type="number" min="0" step="0.5" placeholder="0 = Free"></div>'+
'<div class="fld"><label for="ac">ប្រភេទ</label><input id="ac" placeholder="ឧ. CV" list="acl"><datalist id="acl">'+S.products.map(function(p){return p.category}).filter(function(c,i,a){return c&&a.indexOf(c)==i}).map(function(c){return '<option value="'+esc(c)+'">'}).join("")+'</datalist></div>'+
'<div class="fld"><label for="ai">រូបតំណាង</label><input id="ai" value="📦" class="emo" aria-label="Emoji"></div></div>'+
'<div class="fld"><label for="ad">ពិពណ៌នា</label><textarea id="ad" rows="3" placeholder="ពន្យល់ខ្លីៗអំពីផលិតផលនេះ"></textarea></div></fieldset>'+
'<fieldset class="fgroup"><legend>ឯកសារ</legend><div class="afm two"><div class="fld"><label>ឯកសារផលិតផល</label><label class="drop"><input id="af" type="file" hidden onchange="fileName(this)"><b>ជ្រើសឯកសារ</b><span>មិនទាន់ជ្រើស (ទាញយកបន្ទាប់ពីទិញ)</span></label></div>'+
'<div class="fld"><label>រូបមើលជាមុន</label><label class="drop"><input id="apv" type="file" accept="image/*" hidden onchange="fileName(this)"><b>ជ្រើសរូប</b><span>មិនទាន់ជ្រើស (JPG, PNG)</span></label><p class="hint">ពេលអាប់ឡូតឯកសារ PDF ឬរូប ប្រព័ន្ធបង្កើតរូបមើលជាមុនដោយស្វ័យប្រវត្តិ។ ជ្រើសរូបផ្សេងបាន ប្រសិនបើចង់ប្ដូរ។</p></div></div></fieldset>'+
'<fieldset class="fgroup"><legend>ជម្រើសបន្ថែម</legend>'+
'<div class="afm two"><div class="fld"><label for="asp">តម្លៃសេវា Admin ធ្វើ CV ឱ្យ ($)</label><input id="asp" type="number" min="0" step="0.5" placeholder="ទទេ = គ្មានសេវា"></div>'+
'<div class="fld"><label for="aut">បើកម៉ូដែល Premium តែមួយ</label><select id="aut"><option value="">- គ្មាន -</option>'+CV_TEMPLATES.filter(function(t){return t[2]=="premium"}).map(function(t){return '<option value="'+t[0]+'">'+esc(t[1])+' ★</option>'}).join("")+'</select></div></div>'+
'<label class="opt"><input type="checkbox" id="abd"><span><b>មាន Form បំពេញ CV ក្នុងវេបសាយ</b><small>អតិថិជនអាចវាយព័ត៌មាន ហើយរក្សាទុកជា PDF</small></span></label>'+
'<label class="opt"><input type="checkbox" id="agp"><span><b>★ ជា Premium Pass</b><small>ទិញម្តង ប្រើម៉ូដែល Premium ទាំងអស់ (ឯកសារមិនចាំបាច់)</small></span></label></fieldset>'+
'<div class="formfoot"><button id="ab" class="btn lg" onclick="addP()">បន្ថែម និងអាប់ឡូត</button></div></div>'+
'<div class="panel scroll"><h2>ផលិតផល ('+S.products.length+')</h2><table class="tbl">'+S.products.map(function(p){return '<tr><td>'+esc(p.icon)+'</td><td>'+esc(p.name)+'</td><td>'+(Number(p.price)===0?"Free":money(p.price))+(p.service_price!=null?'<br><span class="cat">សេវា +'+money(p.service_price)+'</span>':"")+(p.grants_premium?'<br><span class="tag premium">Premium Pass ★</span>':"")+(p.unlocks_template?'<br><span class="tag premium">បើកម៉ូដែល '+esc(cvTplName(p.unlocks_template))+' ★</span>':"")+'</td><td>'+(p.file_path?"មានឯកសារ":"គ្មានឯកសារ")+(p.preview_path?" / មានរូប":"")+'</td><td><button class="btn ghost sm" onclick="delP('+p.id+')">លាក់</button></td></tr>'}).join("")+'</table></div>'+
'<div class="panel scroll"><h2>ការបញ្ជាទិញ ('+S.adminOrders.length+')</h2>'+(S.adminOrders.length?'<table class="tbl">'+S.adminOrders.map(function(o){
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
