// ការទិញរបស់ខ្ញុំ និងទាញយកឯកសារ (signed URL)
function orders(){if(!S.orders.length)return '<h1>ការទិញរបស់ខ្ញុំ</h1><div class="empty">មិនទាន់មានការទិញ។</div>';
return '<h1>ការទិញរបស់ខ្ញុំ</h1>'+S.orders.map(function(o){return '<div class="panel"><div class="row" style="margin:0 0 8px"><b>#'+o.id+'</b><span class="tag '+o.status+'">'+(o.status=="paid"?"បានបង់":"រង់ចាំអនុម័ត")+'</span></div><div class="sub" style="margin:0 0 6px">'+new Date(o.created_at).toLocaleString("km-KH")+' - '+money(o.total)+'</div>'+
o.order_items.map(function(i){var p=i.products||{};return '<div class="line"><span style="font-size:24px">'+esc(p.icon)+'</span><span class="grow">'+esc(p.name)+'</span>'+(o.status=="paid"&&p.file_path?'<button class="btn sm" data-f="'+esc(p.file_path)+'" onclick="download(this.dataset.f)">ទាញយក</button>':'<span class="cat">'+(o.status=="paid"?"គ្មានឯកសារ":"នឹងបើកក្រោយអនុម័ត")+'</span>')+'</div>'}).join("")+'</div>'}).join("")}
async function download(path){var r=await db.storage.from("products").createSignedUrl(path,60);if(r.error)return fail(r.error);
var a=document.createElement("a");a.href=r.data.signedUrl;a.download="";document.body.appendChild(a);a.click();a.remove()}
