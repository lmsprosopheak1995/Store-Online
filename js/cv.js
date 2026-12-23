// CV៖ Form បំពេញព័ត៌មាន, ម៉ូដែលច្រើនបែប (មានរូបថត/របារជំនាញ), Preview និងទំព័រ Builder (រក្សាទុកជា PDF)
var CV_AVATAR="data:image/svg+xml;base64,"+btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#cfd8ea"/><circle cx="60" cy="46" r="22" fill="#8a9ab8"/><path d="M16 120c4-28 22-42 44-42s40 14 44 42z" fill="#8a9ab8"/></svg>');
var CV_SAMPLE={
name:"សុខ សុភាព / Sok Sopheap",position:"គណនេយ្យករ / Accountant",phone:"012 345 678",email:"sopheap@email.com",telegram:"@sopheap",address:"ភ្នំពេញ",photo:CV_AVATAR,
profile:"គណនេយ្យករដែលមានបទពិសោធន៍ ៥ ឆ្នាំ ជំនាញរៀបចំរបាយការណ៍ហិរញ្ញវត្ថុ គ្រប់គ្រងបញ្ជីប្រាក់ខែ និងធានាភាពត្រឹមត្រូវនៃឯកសារគណនេយ្យ។ ស្រលាញ់ការងារជាក្រុម ទទួលខុសត្រូវ និងចង់អភិវឌ្ឍជំនាញជានិច្ច។",
experience:"គណនេយ្យករ - ក្រុមហ៊ុន ABC (២០២១ - បច្ចុប្បន្ន)\n- រៀបចំរបាយការណ៍ហិរញ្ញវត្ថុប្រចាំខែ\n- កាត់បន្ថយកំហុសបញ្ជី ៣០%\n- គ្រប់គ្រងបញ្ជីប្រាក់ខែបុគ្គលិក ៥០ នាក់\nជំនួយការគណនេយ្យ - ក្រុមហ៊ុន XYZ (២០១៩ - ២០២១)\n- ចុះបញ្ជីប្រតិបត្តិការប្រចាំថ្ងៃ\n- ផ្ទៀងផ្ទាត់គណនីធនាគារ\n- រៀបចំវិក្កយបត្រ និងឯកសារបង់ពន្ធ\nអ្នកហាត់ការ - ក្រុមហ៊ុន DEF (២០១៨ - ២០១៩)\n- ជួយរៀបចំឯកសារគណនេយ្យ\n- បញ្ចូលទិន្នន័យចូលប្រព័ន្ធ",
education:"បរិញ្ញាបត្រគណនេយ្យ - សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (២០១៧ - ២០២១)\nវិញ្ញាបនបត្រ QuickBooks - មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល (២០២០)",
skills:"Excel:90, QuickBooks:80, ការវិភាគទិន្នន័យ:75, ការងារជាក្រុម:85, Microsoft Word:80, ការគ្រប់គ្រងពេលវេលា:70",
languages:"ខ្មែរ (ភាសាកំណើត)\nEnglish (ល្អ)\n中文 (មូលដ្ឋាន)"};
var CV_FIELDS=[
["name","ឈ្មោះពេញ","text"],["position","មុខតំណែងដែលចង់បាន","text"],["phone","លេខទូរស័ព្ទ","text"],
["email","Email","text"],["telegram","Telegram","text"],["address","អាសយដ្ឋាន","text"],
["profile","ការណែនាំខ្លួន (២-៣ ប្រយោគ)","area"],
["experience","បទពិសោធន៍ការងារ (១ បន្ទាត់ក្នុងមួយការងារ ចាប់ផ្តើម - សម្រាប់ចំណុចរងៗ)","area"],
["education","ការអប់រំ","area"],["skills","ជំនាញ (ខណ្ឌដោយសញ្ញាក្បៀស ឬបន្ទាត់ថ្មី ដាក់កម្រិតបាន ឧ. Excel:90)","area"],["languages","ភាសា","area"]];
S.cvData={};try{S.cvData=JSON.parse(localStorage.getItem("cvdata")||"{}")}catch(e){}

// ម៉ូដែល CV [id, ឈ្មោះ, tier, layout]  layout៖ band (ក្បាលធម្មតា) | hero (ក្បាលពណ៌ + រូប) | side (ជួរចំហៀង + រូប)
// បន្ថែមម៉ូដែលថ្មី៖ ដាក់ក្នុងបញ្ជីនេះ រួចបន្ថែម CSS `.t-ឈ្មោះ` (កំណត់ --a --b) ក្នុង css/style.css
var CV_TEMPLATES=[
["classic","បុរាណ","free","band"],["minimal","សាមញ្ញ (ATS)","free","band"],["slate","ខៀវប្រផេះ + រូប","free","hero"],
["modern","ទំនើប","premium","band"],["side","ខៀវចាស់ ជួរចំហៀង + រូប","premium","side"],["mocha","ត្នោត + រូប","premium","side"],
["teal","បៃតងខៀវ + រូប","premium","side"],["ruby","ក្រហមរ៉ូបី + រូប","premium","hero"],["sun","លឿងខ្មៅ + រូប","premium","hero"]];
S.cvTpl="classic";try{S.cvTpl=localStorage.getItem("cvtpl")||"classic"}catch(e){}
function cvTpl(id){return CV_TEMPLATES.filter(function(x){return x[0]==id})[0]}
function cvTplName(id){var t=cvTpl(id);return t?t[1]:"-"}
function cvOwned(id){return (S.unlocked||[]).some(function(x){return x=="*"||x==id})}
function cvLocked(id){var t=cvTpl(id);return !!t&&t[2]=="premium"&&!S.admin&&!cvOwned(id)}
function cvTplChips(){return '<div class="tools noprint">'+CV_TEMPLATES.map(function(t){return '<button class="chip '+(S.cvTpl==t[0]?"on":"")+'" onclick="setTpl(\''+t[0]+'\')">'+esc(t[1])+(t[2]=="premium"?(cvOwned(t[0])||S.admin?" ✓":" ★"):"")+'</button>'}).join("")+'</div>'}
function setTpl(id){if(S.view=="builder")S.cvData=cvRead();S.cvTpl=id;try{localStorage.setItem("cvtpl",id)}catch(e){}render()}

// ===== រូបថត៖ បង្រួមទៅ 240x240 JPEG ក្នុង Browser =====
function cvPhotoOk(p){return typeof p=="string"&&p.length<200000&&/^data:image\/(jpeg|png|svg\+xml);base64,[A-Za-z0-9+\/=]+$/.test(p)}
S.cvPhoto=cvPhotoOk(S.cvData.photo)?S.cvData.photo:"";
function cvPhotoPick(inp){var f=inp.files&&inp.files[0];if(!f)return;var fr=new FileReader();
fr.onload=function(){var img=new Image();img.onload=function(){var c=document.createElement("canvas"),m=Math.min(img.width,img.height);c.width=c.height=240;
c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,240,240);S.cvPhoto=c.toDataURL("image/jpeg",0.8);cvPhotoUpdated()};img.src=fr.result};fr.readAsDataURL(f)}
function cvPhotoClear(){S.cvPhoto="";cvPhotoUpdated()}
function cvPhotoUpdated(){var p=$("cvphotoprev");if(p){if(S.cvPhoto){p.src=S.cvPhoto;p.style.display=""}else p.style.display="none"}if(S.view=="builder")cvLive()}

// Form (onin = ឈ្មោះ Function ហៅពេលវាយ, withTpl = បង្ហាញការជ្រើសម៉ូដែល)
function cvFld(f,v,onin){var id="cv_"+f[0],h=onin?' oninput="'+onin+'()"':"";
var ai=(f[0]=="profile"||f[0]=="experience"||f[0]=="skills")&&onin;
var lab='<label for="'+id+'">'+esc(f[1])+'</label>';
if(ai)lab='<div class="lrow">'+lab+'<span class="aiw"><button type="button" class="aibtn" id="aibtn_'+f[0]+'" onclick="aiWrite(\''+f[0]+'\')">✨ AI</button><button type="button" class="aibtn" id="aiu_'+f[0]+'" onclick="aiUndo(\''+f[0]+'\')" title="ត្រឡប់" hidden>↶</button></span></div>';
return '<div class="fld">'+lab+(f[2]=="area"?'<textarea id="'+id+'" rows="'+(f[0]=="experience"?5:3)+'"'+h+'>'+esc(v[f[0]]||"")+'</textarea>':'<input id="'+id+'" value="'+esc(v[f[0]]||"")+'"'+h+'>')+'</div>'}
function cvGroup(title,hint,keys,v,onin,grid){var fs=CV_FIELDS.filter(function(f){return keys.indexOf(f[0])>=0});
return '<fieldset class="fgroup"><legend>'+title+'</legend>'+(hint?'<p class="hint">'+hint+'</p>':"")+'<div class="'+(grid?"fg2":"")+'">'+fs.map(function(f){return cvFld(f,v,onin)}).join("")+'</div></fieldset>'}
// Form (onin = ឈ្មោះ Function ហៅពេលវាយ, withTpl = បង្ហាញការជ្រើសម៉ូដែល)
function cvForm(v,onin,withTpl){v=v||{};
var tpl=withTpl?'<div class="fld"><label for="cv_template">ម៉ូដែល CV</label><select id="cv_template">'+CV_TEMPLATES.map(function(t){return '<option value="'+t[0]+'"'+(t[0]==(v.template||S.cvTpl)?" selected":"")+'>'+esc(t[1])+'</option>'}).join("")+'</select></div>':"";
var ph='<div class="photorow"><img id="cvphotoprev" class="phprev" alt="" '+(S.cvPhoto?'src="'+esc(S.cvPhoto)+'"':'style="display:none"')+'><label class="btn ghost sm upl">ជ្រើសរូបថត<input type="file" accept="image/*" hidden onchange="cvPhotoPick(this)"></label><button type="button" class="btn ghost sm" onclick="cvPhotoClear()">លុបរូប</button><span class="cat">ជាជម្រើស សម្រាប់ម៉ូដែលដែលមានរូប</span></div>';
return tpl+'<fieldset class="fgroup"><legend>១. ព័ត៌មានផ្ទាល់ខ្លួន</legend>'+ph+'<div>'+CV_FIELDS.filter(function(f){return f[0]=="name"||f[0]=="position"}).map(function(f){return cvFld(f,v,onin)}).join("")+'</div></fieldset>'+
cvGroup("២. ទំនាក់ទំនង","",["phone","email","telegram","address"],v,onin,true)+
(onin&&window.aiLangCtl?aiLangCtl():"")+cvGroup("៣. ការណែនាំ និងបទពិសោធន៍","ចាប់ផ្តើមបន្ទាត់ដោយ - ដើម្បីធ្វើជាចំណុច",["profile","experience","education"],v,onin)+
cvGroup("៤. ជំនាញ និងភាសា","",["skills","languages"],v,onin)+
cvGroup("៥. ព័ត៌មានផ្ទាល់ខ្លួន (ជាជម្រើស)","ប្រើក្នុងម៉ូដែលរាជការ/ផ្លូវការ និងម៉ូដែលថ្មីៗ",["gender","dob","pob","nationality","marital","religion","health"],v,onin,true)+
cvGroup("៦. ចំណុចខ្លាំង ចំណូលចិត្ត និងអ្នកធានា (ជាជម្រើស)","",["strengths","interests","reference"],v,onin)}
function cvRead(){var d={};CV_FIELDS.forEach(function(f){var e=$("cv_"+f[0]);d[f[0]]=e?e.value.trim():""});
var t=$("cv_template");d.template=t&&t.value?t.value:S.cvTpl;d.photo=S.cvPhoto||"";return d}

// ===== Render =====
function cvList(t){var h="",ul=false;String(t||"").split("\n").map(function(s){return s.trim()}).filter(Boolean).forEach(function(l){
if(l.charAt(0)=="-"){if(!ul){h+="<ul>";ul=true}h+="<li>"+esc(l.replace(/^-\s*/,""))+"</li>"}else{if(ul){h+="</ul>";ul=false}h+="<p>"+esc(l)+"</p>"}});
return h+(ul?"</ul>":"")}
function cvSec(title,body){return body?'<h3>'+title+'</h3>'+body:""}
// ជំនាញ៖ "Excel:90" ឬ "Excel|90" = មានរបារកម្រិត
function cvSkillItems(t){return String(t||"").split(/[,\n]/).map(function(s){return s.trim()}).filter(Boolean).map(function(s){var m=s.match(/^(.*?)\s*[:|]\s*(\d{1,3})\s*%?$/);return m&&m[1]?{n:m[1],l:Math.min(100,+m[2])}:{n:s,l:null}})}
function cvBars(items){return items.map(function(i){return '<div class="sk"><span>'+esc(i.n)+'</span>'+(i.l!=null?'<div class="bar"><i style="width:'+i.l+'%"></i></div>':"")+'</div>'}).join("")}
function cvPh(d){var n=String(d.name||"?").trim().charAt(0)||"?";return '<div class="ph">'+(cvPhotoOk(d.photo)?'<img src="'+d.photo+'" alt="">':'<span>'+esc(n)+'</span>')+'</div>'}
function cvHtml(d,t){d=d||{};var T=(Array.isArray(t)?t:cvTpl(t||S.cvTpl))||CV_TEMPLATES[0];t=T[0];var L=T[3],X=cvSpecAttr(T);if(window.CVX_META&&CVX_META[t])return cvxRender(d,T);
var cts=[d.phone,d.email,d.telegram,d.address].filter(Boolean),sk=cvSkillItems(d.skills);
var name=esc(d.name||"ឈ្មោះរបស់អ្នក"),pos=esc(d.position||""),cls='cv l-'+L+' t-'+t+X.cls;
var main=cvSec("ការណែនាំខ្លួន / Profile",cvList(d.profile))+cvSec("បទពិសោធន៍ការងារ / Experience",cvList(d.experience))+cvSec("ការអប់រំ / Education",cvList(d.education));
if(L=="side")return '<div class="'+cls+'"'+X.st+'><div class="side">'+cvPh(d)+'<h2>'+name+'</h2><div class="pos">'+pos+'</div>'+
cvSec("ទំនាក់ទំនង",cts.map(function(c){return "<p>"+esc(c)+"</p>"}).join(""))+cvSec("ជំនាញ / Skills",cvBars(sk))+cvSec("ភាសា / Languages",cvList(d.languages))+'</div><div class="main">'+main+'</div></div>';
if(L=="hero")return '<div class="'+cls+'"'+X.st+'><div class="hd">'+cvPh(d)+'<div><h2>'+name+'</h2><div class="pos">'+pos+'</div><div class="ct">'+cts.map(esc).join("  |  ")+'</div></div></div>'+
main+cvSec("ជំនាញ / Skills",sk.length?'<div class="skg">'+cvBars(sk)+'</div>':"")+cvSec("ភាសា / Languages",cvList(d.languages))+'</div>';
return '<div class="'+cls+'"'+X.st+'><div class="hd"><h2>'+name+'</h2><div class="pos">'+pos+'</div><div class="ct">'+cts.map(esc).join("  |  ")+'</div></div>'+
main+cvSec("ជំនាញ / Skills",sk.length?"<p>"+sk.map(function(i){return esc(i.n)}).join(" · ")+"</p>":"")+cvSec("ភាសា / Languages",cvList(d.languages))+'</div>'}

// ទំព័រ Builder៖ Form ខាងឆ្វេង Preview ខាងស្តាំ
function builder(){
return '<h1>បំពេញ CV របស់អ្នក</h1><p class="sub noprint">ជ្រើសម៉ូដែល វាយព័ត៌មាន ហើយមើលលទ្ធផលភ្លាមៗ រួចចុចរក្សាទុកជា PDF។</p>'+cvTplChips()+cvOwnedBanner()+
'<div class="two bld"><div class="panel formcol noprint">'+cvForm(S.cvData,"cvLive")+(cvLocked(S.cvTpl)?cvLockNote():'<div class="dlrow"><button class="btn" onclick="cvDownload(\'pdf\')">⬇ ទាញយក PDF</button><button class="btn" onclick="cvDownload(\'word\')">⬇ ទាញយក Word</button></div> ')+'<button class="btn ghost" onclick="cvFillSample()">ប្រើឧទាហរណ៍</button></div>'+
'<div class="prevcol"><div id="cvprev" class="panel"></div></div></div>'}
function cvLive(){S.cvData=cvRead();try{localStorage.setItem("cvdata",JSON.stringify(S.cvData))}catch(e){}
var empty=!S.cvData.name&&!S.cvData.position&&!S.cvData.profile&&!S.cvData.experience;
$("cvprev").className="panel prev"+(cvLocked(S.cvTpl)?" wm":"");$("cvprev").innerHTML=(empty?'<div class="prevtag noprint">ឧទាហរណ៍ មើលជាមុន</div>':"")+cvHtml(empty?Object.assign({},CV_SAMPLE,{photo:S.cvPhoto||CV_SAMPLE.photo}):S.cvData)}
function cvFillSample(){S.cvData=Object.assign({},CV_SAMPLE);delete S.cvData.photo;S.cvPhoto="";render()}
// Admin៖ យកព័ត៌មានរបស់អតិថិជនទៅបើកក្នុង Builder ដើម្បីរក្សាទុកជា PDF (ប្រើម៉ូដែលដែលអតិថិជនជ្រើស)
function openInBuilder(orderId){var o=S.adminOrders.filter(function(x){return x.id==orderId})[0];if(!o||!o.service_info)return;S.cvData=o.service_info;S.cvPhoto=cvPhotoOk(o.service_info.photo)?o.service_info.photo:"";if(o.service_info.template)S.cvTpl=o.service_info.template;go("builder")}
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
