// CV៖ Form បំពេញព័ត៌មាន, ការមើលជាមុន (Preview) និងទំព័រ Builder (រក្សាទុកជា PDF)
var CV_SAMPLE={
name:"សុខ សុភាព / Sok Sopheap",position:"គណនេយ្យករ / Accountant",phone:"012 345 678",email:"sopheap@email.com",telegram:"@sopheap",address:"ភ្នំពេញ",
profile:"គណនេយ្យករដែលមានបទពិសោធន៍ ៥ ឆ្នាំ ជំនាញរៀបចំរបាយការណ៍ហិរញ្ញវត្ថុ និងគ្រប់គ្រងបញ្ជីប្រាក់ខែ។",
experience:"គណនេយ្យករ - ក្រុមហ៊ុន ABC (២០២១ - បច្ចុប្បន្ន)\n- រៀបចំរបាយការណ៍ប្រចាំខែ\n- កាត់បន្ថយកំហុសបញ្ជី ៣០%",
education:"បរិញ្ញាបត្រគណនេយ្យ - សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (២០១៧ - ២០២១)",
skills:"Excel, QuickBooks, ការវិភាគទិន្នន័យ, ការងារជាក្រុម",
languages:"ខ្មែរ (ភាសាកំណើត), English (ល្អ)"};
var CV_FIELDS=[
["name","ឈ្មោះពេញ","text"],["position","មុខតំណែងដែលចង់បាន","text"],["phone","លេខទូរស័ព្ទ","text"],
["email","Email","text"],["telegram","Telegram","text"],["address","អាសយដ្ឋាន","text"],
["profile","ការណែនាំខ្លួន (២-៣ ប្រយោគ)","area"],
["experience","បទពិសោធន៍ការងារ (១ បន្ទាត់ក្នុងមួយការងារ ចាប់ផ្តើម - សម្រាប់ចំណុចរងៗ)","area"],
["education","ការអប់រំ","area"],["skills","ជំនាញ (ខណ្ឌដោយសញ្ញាក្បៀស ឬបន្ទាត់ថ្មី)","area"],["languages","ភាសា","area"]];
S.cvData={};try{S.cvData=JSON.parse(localStorage.getItem("cvdata")||"{}")}catch(e){}
// ម៉ូដែល CV (បន្ថែមម៉ូដែលថ្មី៖ ដាក់ក្នុងបញ្ជីនេះ រួចបន្ថែម CSS .t-ឈ្មោះ ក្នុង css/style.css)
// [id, ឈ្មោះ, tier]៖ free = ប្រើបានគ្រប់គ្នា, premium = ត្រូវទិញ (មានសញ្ញាទឹកបើមិនទាន់ទិញ)
var CV_TEMPLATES=[["classic","បុរាណ","free"],["modern","ទំនើប","premium"],["minimal","សាមញ្ញ (ATS)","free"],["side","ជួរចំហៀង","premium"]];
function cvLocked(id){var t=CV_TEMPLATES.filter(function(x){return x[0]==id})[0];return !!t&&t[2]=="premium"&&!S.admin&&!cvOwned(id)}
function cvOwned(id){return (S.unlocked||[]).some(function(x){return x=="*"||x==id})}
S.cvTpl="classic";try{S.cvTpl=localStorage.getItem("cvtpl")||"classic"}catch(e){}
function cvTplName(id){var t=CV_TEMPLATES.filter(function(x){return x[0]==id})[0];return t?t[1]:"-"}
function cvTplChips(){return '<div class="tools noprint">'+CV_TEMPLATES.map(function(t){return '<button class="chip '+(S.cvTpl==t[0]?"on":"")+'" onclick="setTpl(\''+t[0]+'\')">'+esc(t[1])+(t[2]=="premium"?(cvOwned(t[0])||S.admin?" ✓":" ★"):"")+'</button>'}).join("")+'</div>'}
function setTpl(id){if(S.view=="builder")S.cvData=cvRead();S.cvTpl=id;try{localStorage.setItem("cvtpl",id)}catch(e){}render()}

// Form (onin = ឈ្មោះ Function ហៅពេលវាយ, withTpl = បង្ហាញការជ្រើសម៉ូដែល)
function cvForm(v,onin,withTpl){v=v||{};
var tpl=withTpl?'<div class="fld"><label for="cv_template">ម៉ូដែល CV</label><select id="cv_template">'+CV_TEMPLATES.map(function(t){return '<option value="'+t[0]+'"'+(t[0]==(v.template||S.cvTpl)?" selected":"")+'>'+esc(t[1])+'</option>'}).join("")+'</select></div>':"";
return tpl+CV_FIELDS.map(function(f){var id="cv_"+f[0],h=onin?' oninput="'+onin+'()"':"";
return '<div class="fld"><label for="'+id+'">'+esc(f[1])+'</label>'+(f[2]=="area"?'<textarea id="'+id+'" rows="3"'+h+'>'+esc(v[f[0]]||"")+'</textarea>':'<input id="'+id+'" value="'+esc(v[f[0]]||"")+'"'+h+'>')+'</div>'}).join("")}
function cvRead(){var d={};CV_FIELDS.forEach(function(f){var e=$("cv_"+f[0]);d[f[0]]=e?e.value.trim():""});
var t=$("cv_template");d.template=t&&t.value?t.value:S.cvTpl;return d}

// បន្ទាត់ចាប់ផ្តើមដោយ - ជាចំណុច ឯទៀតជាកថាខណ្ឌ
function cvList(t){var h="",ul=false;String(t||"").split("\n").map(function(s){return s.trim()}).filter(Boolean).forEach(function(l){
if(l.charAt(0)=="-"){if(!ul){h+="<ul>";ul=true}h+="<li>"+esc(l.replace(/^-\s*/,""))+"</li>"}else{if(ul){h+="</ul>";ul=false}h+="<p>"+esc(l)+"</p>"}});
return h+(ul?"</ul>":"")}
function cvSec(title,body){return body?'<h3>'+title+'</h3>'+body:""}
function cvHtml(d,t){d=d||{};t=t||S.cvTpl||"classic";
var cts=[d.phone,d.email,d.telegram,d.address].filter(Boolean);
var skl=String(d.skills||"").split(/[,\n]/).map(function(s){return s.trim()}).filter(Boolean);
var sk=skl.map(esc).join(" · ");
var name=esc(d.name||"ឈ្មោះរបស់អ្នក"),pos=esc(d.position||"");
if(t=="side"){
return '<div class="cv t-side"><div class="side"><h2>'+name+'</h2><div class="pos">'+pos+'</div>'+cvSec("ទំនាក់ទំនង",cts.map(function(c){return "<p>"+esc(c)+"</p>"}).join(""))+
cvSec("ជំនាញ / Skills",skl.map(function(c){return "<p>"+esc(c)+"</p>"}).join(""))+cvSec("ភាសា / Languages",cvList(d.languages))+'</div>'+
'<div class="main">'+cvSec("ការណែនាំខ្លួន / Profile",cvList(d.profile))+cvSec("បទពិសោធន៍ការងារ / Experience",cvList(d.experience))+cvSec("ការអប់រំ / Education",cvList(d.education))+'</div></div>'}
return '<div class="cv t-'+esc(t)+'"><div class="hd"><h2>'+name+'</h2><div class="pos">'+pos+'</div><div class="ct">'+cts.map(esc).join("  |  ")+'</div></div>'+
cvSec("ការណែនាំខ្លួន / Profile",cvList(d.profile))+cvSec("បទពិសោធន៍ការងារ / Experience",cvList(d.experience))+
cvSec("ការអប់រំ / Education",cvList(d.education))+cvSec("ជំនាញ / Skills",sk?"<p>"+sk+"</p>":"")+cvSec("ភាសា / Languages",cvList(d.languages))+'</div>'}

// ទំព័រ Builder៖ Form ខាងឆ្វេង Preview ខាងស្តាំ
function builder(){
return '<h1>បំពេញ CV របស់អ្នក</h1><p class="sub noprint">ជ្រើសម៉ូដែល វាយព័ត៌មាន ហើយមើលលទ្ធផលភ្លាមៗ រួចចុចរក្សាទុកជា PDF។</p>'+cvTplChips()+cvOwnedBanner()+
'<div class="two"><div class="panel formcol noprint">'+cvForm(S.cvData,"cvLive")+(cvLocked(S.cvTpl)?cvLockNote():'<button class="btn" onclick="window.print()">រក្សាទុក / បោះពុម្ពជា PDF</button> ')+'<button class="btn ghost" onclick="cvFillSample()">ប្រើឧទាហរណ៍</button></div>'+
'<div class="prevcol"><div id="cvprev" class="panel"></div></div></div>'}
function cvLive(){S.cvData=cvRead();try{localStorage.setItem("cvdata",JSON.stringify(S.cvData))}catch(e){}$("cvprev").className="panel"+(cvLocked(S.cvTpl)?" wm":"");$("cvprev").innerHTML=cvHtml(S.cvData)}
function cvFillSample(){S.cvData=Object.assign({},CV_SAMPLE);render()}
// Admin៖ យកព័ត៌មានរបស់អតិថិជនទៅបើកក្នុង Builder ដើម្បីរក្សាទុកជា PDF (ប្រើម៉ូដែលដែលអតិថិជនជ្រើស)
function openInBuilder(orderId){var o=S.adminOrders.filter(function(x){return x.id==orderId})[0];if(!o||!o.service_info)return;S.cvData=o.service_info;if(o.service_info.template)S.cvTpl=o.service_info.template;go("builder")}
// ទៅទំព័រផលិតផល Premium Pass (ផលិតផលដែល Admin ធីក grants_premium)
function buyPremium(){var p=S.products.filter(function(x){return x.grants_premium})[0];if(p)showDetail(p.id);else{toast("មិនទាន់មាន Premium Pass សូមទាក់ទង Admin");go("shop")}}

// ផលិតផលដែលលក់ម៉ូដែលនីមួយៗ (unlocks_template) និង Premium Pass (grants_premium)
function tplProduct(id){return S.products.filter(function(x){return x.unlocks_template==id})[0]}
function passProduct(){return S.products.filter(function(x){return x.grants_premium})[0]}
function cvLockNote(){var tp=tplProduct(S.cvTpl),ps=passProduct();
return '<div class="note">ម៉ូដែល "'+esc(cvTplName(S.cvTpl))+'" ជា Premium ★ ទិញម៉ូដែលនេះតែមួយ ឬទិញ Premium Pass ដើម្បីបើកទាំងអស់ រួចរក្សាទុក PDF ឥតមានសញ្ញាទឹក ឬជ្រើសម៉ូដែល Free</div>'+
(tp?'<button class="btn" onclick="showDetail('+tp.id+')">ទិញម៉ូដែលនេះ ('+money(tp.price)+')</button> ':'')+
(ps?'<button class="btn ghost" onclick="showDetail('+ps.id+')">Premium Pass ទាំងអស់ ('+money(ps.price)+')</button> ':'')+
(!tp&&!ps?'<span class="cat">មិនទាន់មានផលិតផលលក់ម៉ូដែលនេះ សូមទាក់ទង Admin</span> ':'')}
function cvOwnedBanner(){if(S.premium)return '<div class="note noprint">★ Premium Pass៖ អ្នកប្រើម៉ូដែលទាំងអស់បាន</div>';
var l=(S.unlocked||[]).filter(function(x){return x!="*"}).map(cvTplName);
return l.length?'<div class="note noprint">★ ម៉ូដែល Premium ដែលអ្នកបានបើក៖ '+esc(l.join(", "))+'</div>':""}
