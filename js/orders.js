// ការទិញរបស់ខ្ញុំ៖ ទាញយកគំរូ, បំពេញ CV, ទាញយក CV ដែល Admin ធ្វើឱ្យ
function orders(){
if(!S.orders.length)return '<h1>ការទិញរបស់ខ្ញុំ</h1><div class="empty">មិនទាន់មានការទិញ។</div>';
return '<h1>ការទិញរបស់ខ្ញុំ</h1>'+S.orders.map(function(o){var paid=o.status=="paid";
return '<div class="panel"><div class="row" style="margin:0 0 8px"><b>#'+o.id+'</b><span class="tag '+o.status+'">'+(paid?"បានបង់":"រង់ចាំអនុម័ត")+'</span>'+
(!paid&&o.method!="manual"?'<button class="btn sm" onclick="payNow('+o.id+').catch(fail)">បង់ប្រាក់ឥឡូវ</button>':"")+'</div>'+
'<div class="sub" style="margin:0 0 6px">'+new Date(o.created_at).toLocaleString("km-KH")+' - '+money(o.total)+'</div>'+
o.order_items.map(function(i){return itemRow(o,i)}).join("")+'</div>'}).join("")}
function itemRow(o,i){var p=i.products||{},act="";
if(o.status!="paid")act='<span class="cat">នឹងបើកក្រោយអនុម័ត</span>';
else{
if(p.file_path)act+='<button class="btn sm" data-f="'+esc(p.file_path)+'" onclick="download(this.dataset.f)">ទាញយកគំរូ</button>';
if(p.unlocks_template)act+='<span class="tag paid">ម៉ូដែល '+esc(cvTplName(p.unlocks_template))+' ★ បានបើក</span><button class="btn ghost sm" onclick="go(\'builder\')">បំពេញ CV</button>';
if(p.grants_premium)act+='<span class="tag paid">Premium ★ បានបើក</span><button class="btn ghost sm" onclick="go(\'builder\')">បំពេញ CV</button>';
if(p.has_builder)act+='<button class="btn ghost sm" onclick="go(\'builder\')">បំពេញ CV</button>';
if(i.service)act+=i.delivered_path?'<button class="btn sm" data-f="'+esc(i.delivered_path)+'" onclick="download(this.dataset.f)">ទាញយក CV ដែល Admin ធ្វើ</button>':'<span class="tag pending">Admin កំពុងរៀបចំ CV</span>';
if(!act)act='<span class="cat">គ្មានឯកសារ</span>'}
return '<div class="line"><span style="font-size:24px">'+esc(p.icon)+'</span><span class="grow">'+esc(p.name)+(i.service?' <span class="cat">+ សេវា Admin</span>':"")+'</span><span class="acts">'+act+'</span></div>'}
async function download(path){var r=await db.storage.from("products").createSignedUrl(path,60);if(r.error)return fail(r.error);
var a=document.createElement("a");a.href=r.data.signedUrl;a.download="";document.body.appendChild(a);a.click();a.remove()}
