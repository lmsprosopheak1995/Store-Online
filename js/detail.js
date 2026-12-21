// ទំព័រលម្អិតផលិតផល៖ រូបមើលជាមុន, ឧទាហរណ៍ CV, ពិពណ៌នា, Free/Premium
function pubUrl(path){return db.storage.from("previews").getPublicUrl(path).data.publicUrl}
function showDetail(id){S.detailId=id;go("detail")}
function detail(){var p=prod(S.detailId);if(!p)return shop();
var inC=S.cart.indexOf(p.id)>=0,free=isFree(p),btn="";
if(free){btn='<button class="btn" onclick="freeDownload('+p.id+')">ទាញយកឥតគិតថ្លៃ</button>'}
else btn=inC?'<button class="btn ghost" onclick="go(\'cart\')">មានក្នុងកន្ត្រក</button>':'<button class="btn" onclick="add('+p.id+')">ទិញ Premium</button>';
if(p.service_price!=null&&free)btn+=' <button class="btn ghost" onclick="addSvc('+p.id+')">ស្នើសេវា Admin ធ្វើ CV ឱ្យ (+'+money(p.service_price)+')</button>';
if(p.has_builder)btn+=' <button class="btn ghost" onclick="go(\'builder\')">បំពេញ CV ខ្លួនឯង</button>';
return '<button class="btn ghost sm" onclick="go(\'shop\')">← ត្រឡប់</button><h1 style="margin-top:12px">'+esc(p.name)+' '+tierTag(p)+'</h1>'+
'<div class="two"><div>'+(p.preview_path?'<img class="pimg" src="'+esc(pubUrl(p.preview_path))+'" alt="រូបមើលជាមុន">':"")+
(p.has_builder?'<h2 style="margin-top:12px">ឧទាហរណ៍ CV ('+CV_TEMPLATES.length+' ម៉ូដែល)</h2>'+cvTplChips()+'<div class="panel">'+cvHtml(CV_SAMPLE)+'</div>':"")+
(!p.preview_path&&!p.has_builder?'<div class="cover panel" style="background:'+esc(p.color)+'">'+esc(p.icon)+'</div>':"")+'</div>'+
'<div class="panel"><div class="price">'+(free?"Free":money(p.price))+'</div><div class="cat" style="margin-bottom:8px">'+esc(p.category)+'</div>'+
(p.description?'<p>'+esc(p.description).replace(/\n/g,"<br>")+'</p>':"")+
(p.has_builder?'<p class="sub">Form បំពេញ CV៖ ម៉ូដែល Free ប្រើបានភ្លាម ម៉ូដែលដែលមាន ★ ជា Premium (ត្រូវទិញផលិតផល Premium ដើម្បីរក្សាទុក PDF ឥតមានសញ្ញាទឹក)។</p>':"")+
(p.unlocks_template?'<div class="note">★ បើកម៉ូដែល CV "'+esc(cvTplName(p.unlocks_template))+'" ជារៀងរហូត (ទិញម្តង)។ ចង់បានទាំងអស់ សូមមើល Premium Pass។</div>':"")+
(p.grants_premium?'<div class="note">★ បង់ម្តងតែមួយ ប្រើម៉ូដែល CV Premium ទាំងអស់ និងរក្សាទុក PDF ឥតមានសញ្ញាទឹក ជារៀងរហូត។</div>':"")+
(p.service_price!=null?'<div class="note">មានសេវា Admin ធ្វើ CV ឱ្យ៖ +'+money(p.service_price)+(free?"":" (ជ្រើសក្នុងកន្ត្រក)")+'</div>':"")+btn+'</div></div>'}
