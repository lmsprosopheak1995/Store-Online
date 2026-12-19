// Admin៖ បន្ថែម/លាក់ផលិតផល អាប់ឡូតឯកសារ អនុម័តការទូទាត់
function admin(){return '<h1>Admin</h1><div class="panel"><h2>បន្ថែមផលិតផល</h2><div class="tools"><input id="an" placeholder="ឈ្មោះផលិតផល" style="flex:2 1 200px"><input id="ap" type="number" min="0" step="0.5" placeholder="តម្លៃ $" style="width:110px"><input id="ac" placeholder="ប្រភេទ" style="width:130px"><input id="ai" value="📦" style="width:70px" aria-label="Emoji"></div><div class="tools"><input id="af" type="file"><button id="ab" class="btn" onclick="addP()">បន្ថែម និងអាប់ឡូត</button></div></div>'+
'<div class="panel scroll"><h2>ផលិតផល ('+S.products.length+')</h2><table>'+S.products.map(function(p){return '<tr><td>'+esc(p.icon)+'</td><td>'+esc(p.name)+'</td><td>'+money(p.price)+'</td><td>'+(p.file_path?"មានឯកសារ":"គ្មានឯកសារ")+'</td><td><button class="btn ghost sm" onclick="delP('+p.id+')">លាក់</button></td></tr>'}).join("")+'</table></div>'+
'<div class="panel scroll"><h2>ការបញ្ជាទិញ ('+S.adminOrders.length+')</h2>'+(S.adminOrders.length?'<table>'+S.adminOrders.map(function(o){return '<tr><td>#'+o.id+'</td><td>'+esc(o.name)+'<br><span class="cat">'+esc(o.contact)+' / '+esc(o.method)+'</span></td><td>'+money(o.total)+'</td><td><span class="tag '+o.status+'">'+(o.status=="paid"?"បានបង់":"រង់ចាំ")+'</span></td><td>'+(o.status=="pending"?'<button class="btn sm" onclick="approve('+o.id+')">អនុម័ត</button>':"")+'</td></tr>'}).join("")+'</table>':'<div class="empty">មិនទាន់មានការបញ្ជាទិញ។</div>')+'</div>'}
async function addP(){var n=$("an").value.trim(),p=parseFloat($("ap").value);if(!n||isNaN(p))return toast("សូមបំពេញឈ្មោះ និងតម្លៃ");
var f=$("af").files[0],path=null;$("ab").disabled=true;
if(f){var ext=(f.name.split(".").pop()||"bin").replace(/[^a-zA-Z0-9]/g,"").slice(0,8)||"bin";path=Date.now()+"-"+Math.random().toString(36).slice(2,8)+"."+ext;
var u=await db.storage.from("products").upload(path,f);if(u.error){$("ab").disabled=false;return fail(u.error)}}
var cols=["#cfe0ff","#ffe3a8","#d5f1e3","#f9d4dc","#e3d8f7","#ffd9c2"];
var r=await db.from("products").insert({name:n,price:p,category:$("ac").value.trim()||"ផ្សេងៗ",icon:$("ai").value.trim()||"📦",color:cols[S.products.length%6],file_path:path});
if(r.error){$("ab").disabled=false;return fail(r.error)}
await loadProducts();toast("បានបន្ថែមផលិតផល");render()}
async function delP(id){var r=await db.from("products").update({active:false}).eq("id",id);if(r.error)return fail(r.error);await loadProducts();render()}
async function approve(id){var r=await db.from("orders").update({status:"paid"}).eq("id",id);if(r.error)return fail(r.error);toast("បានអនុម័ត");await loadAdmin();render()}
