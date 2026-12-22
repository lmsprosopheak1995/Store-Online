// ម៉ូដែល CV ថ្មី ៨ (រចនាប័ទ្មអាជីព៖ ព័ត៌មានផ្ទាល់ខ្លួន ចំណុចខ្លាំង អ្នកធានា សេចក្តីប្រកាស)
// layout xl = ជួរចំហៀងឆ្វេង | xr = ផ្ទាំងស្តាំ | xs = ជួរតែមួយ
CV_FIELDS.push(["gender","ភេទ","text"],["dob","ថ្ងៃខែឆ្នាំកំណើត","text"],["pob","ទីកន្លែងកំណើត","text"],["nationality","សញ្ជាតិ","text"],
["marital","ស្ថានភាពគ្រួសារ","text"],["religion","សាសនា","text"],["health","សុខភាព","text"],
["strengths","ចំណុចខ្លាំង (១ បន្ទាត់ក្នុងមួយចំណុច)","area"],["interests","ចំណូលចិត្ត (១ បន្ទាត់ក្នុងមួយចំណុច)","area"],["reference","អ្នកធានា (ឈ្មោះ មុខតំណែង លេខទូរស័ព្ទ)","area"]);
Object.assign(CV_SAMPLE,{gender:"ស្រី / Female",dob:"18/11/2003",pob:"ខេត្តកំពត / Kampot",nationality:"ខ្មែរ / Cambodian",marital:"នៅលីវ / Single",religion:"ព្រះពុទ្ធសាសនា / Buddhism",health:"ល្អ / Good",
strengths:"ខ្នះខ្នែង និងទទួលខុសត្រូវ\nស្មោះត្រង់\nរៀនសូត្របានលឿន\nមានវិន័យ",interests:"ការអប់រំ\nការអាន\nសកម្មភាពសហគមន៍",reference:"លោក សុខ សៃវាល - ប្រធានផ្នែកគណនេយ្យ - 012 888 999"});
CV_TEMPLATES.push(
["royal","ខ្មែរ រាជការ មានបឋមកថា + រូប","free","xs"],["khmerplain","ខ្មែរ ផ្លូវការ + រូប","free","xs"],["plain","អង់គ្លេស សាមញ្ញ + រូប","free","xs"],
["pill","ខៀវចាស់ ក្បាលមូល + រូប","premium","xl"],["slateline","ប្រផេះខៀវ គូសបន្ទាត់ + រូប","premium","xl"],["panel","ខៀវងងឹត ផ្ទាំងស្តាំ + រូប","premium","xr"],
["arch","ត្នោតទង់ដែង ក្បាលវៀន + រូប","premium","xl"],["corner","ស ជ្រុងខៀវ + រូប","premium","xl"]);
var CVX_META={
pill:{lang:"en",sum:"About Me",pi:"Personal Information",edu:"Education",exp:"Work Experience"},
slateline:{lang:"en",sum:"About Me",pi:"Personal Data",edu:"Education",exp:"Work Experience",side2:"interests"},
panel:{lang:"en",sum:"About Me",pi:"Personal Information",edu:"Education Background",exp:"Work Experience"},
arch:{lang:"en",sum:"About Me",pi:"Personal Information",edu:"Education Background",exp:"Work Experience"},
corner:{lang:"en",sum:"Profile",pi:"Personal Information",edu:"Education Background",exp:"Work Experience"},
plain:{lang:"en",sum:"Summary",pi:"Personal Information",edu:"Education",exp:"Work Experience"},
khmerplain:{lang:"km",sum:"ប្រវត្តិរូបសង្ខេប",pi:"ព័ត៌មានផ្ទាល់ខ្លួន",edu:"ប្រវត្តិការសិក្សា",exp:"បទពិសោធន៍ការងារ"},
royal:{lang:"km",sum:"ការណែនាំខ្លួន",pi:"ព័ត៌មានផ្ទាល់ខ្លួន",edu:"កម្រិតការសិក្សា",exp:"បទពិសោធន៍ការងារ",royal:true}};
var CVX_LBL={
en:{contact:"Contact",skills:"Skills",strengths:"Strengths",interests:"Interests",languages:"Languages",ref:"Reference",decl:"Declaration",apply:"Applying for",name:"Full Name",gender:"Gender",dob:"Date of Birth",pob:"Place of Birth",nationality:"Nationality",marital:"Marital Status",religion:"Religion",health:"Health",phone:"Phone",email:"Email",address:"Address",
declText:"I hereby declare that all the information provided in this CV is true and accurate to the best of my knowledge and belief. I take full responsibility for the accuracy of the information stated above."},
km:{contact:"ទំនាក់ទំនង",skills:"ជំនាញ",strengths:"ចំណុចខ្លាំង",interests:"ចំណូលចិត្ត",languages:"ភាសា",ref:"អ្នកធានា",decl:"សេចក្តីប្រកាស",apply:"ដាក់ពាក្យ",name:"ឈ្មោះ និងនាមត្រកូល",gender:"ភេទ",dob:"ថ្ងៃខែឆ្នាំកំណើត",pob:"ទីកន្លែងកំណើត",nationality:"សញ្ជាតិ",marital:"ស្ថានភាពគ្រួសារ",religion:"សាសនា",health:"សុខភាព",phone:"លេខទូរស័ព្ទ",email:"អ៊ីមែល",address:"អាសយដ្ឋាន",
declText:"ខ្ញុំសូមបញ្ជាក់ថា រាល់ព័ត៌មានដែលបានផ្តល់ជូនខាងលើ គឺជាព័ត៌មានពិត និងត្រឹមត្រូវតាមការពិត។ ខ្ញុំសូមទទួលខុសត្រូវចំពោះរាល់ព័ត៌មានទាំងអស់ដែលបានរៀបរាប់ក្នុងប្រវត្តិរូបសង្ខេបនេះ។"}};
var CVX_IC={phone:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.56 3.5a1 1 0 01-.25 1z"/></svg>',
mail:'<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>',
tg:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21 3L3 10.5l5.5 2L10 19l3-3.5 4.5 3.5z"/></svg>',
pin:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/></svg>'};
function cvxLines(t){return String(t||"").split("\n").map(function(s){return s.replace(/^-\s*/,"").trim()}).filter(Boolean)}
function cvxUl(a,cls){return a.length?'<ul class="'+(cls||"sl")+'">'+a.map(function(x){return "<li>"+x+"</li>"}).join("")+"</ul>":""}
function cvxBlock(t,plain){var h="",ul=false;String(t||"").split("\n").map(function(s){return s.trim()}).filter(Boolean).forEach(function(l){
if(l.charAt(0)=="-"){if(!ul){h+="<ul>";ul=true}h+="<li>"+esc(l.replace(/^-\s*/,""))+"</li>"}else{if(ul){h+="</ul>";ul=false}h+='<p'+(plain?'':' class="jt"')+'>'+esc(l)+"</p>"}});return h+(ul?"</ul>":"")}
function cvxSec(title,body,cls){return body?'<section class="xsec '+(cls||"")+'"><h3>'+title+"</h3>"+body+"</section>":""}
function cvxRender(d,T){d=d||{};var id=T[0],m=CVX_META[id],lay=T[3],L=CVX_LBL[m.lang],E=function(x){return esc(x||"")};
var name=E(d.name||"ឈ្មោះរបស់អ្នក"),pos=E(d.position);
var ph='<div class="xph">'+(cvPhotoOk(d.photo)?'<img src="'+d.photo+'" alt="">':'<span>'+E(String(d.name||"?").trim().charAt(0))+"</span>")+"</div>";
var ic=function(k,v){return v?'<li><i>'+CVX_IC[k]+"</i><span>"+E(v)+"</span></li>":""};
var contact=cvxUl([ic("phone",d.phone),ic("mail",d.email),ic("tg",d.telegram),ic("pin",d.address)].filter(Boolean).map(function(x){return x.slice(4,-5)}),"ic");
var kvr=function(k,v){return v?'<tr><td>'+L[k]+'</td><td class="v">'+E(v)+"</td></tr>":""};
var pers=["gender","dob","pob","nationality","marital","religion","health"].map(function(k){return kvr(k,d[k])}).join("");
var persT=pers?'<table class="kv">'+kvr("name",d.name)+pers+"</table>":"";
var skills=cvxUl(cvSkillItems(d.skills).map(function(i){return E(i.n)})),str=cvxUl(cvxLines(d.strengths).map(E)),int=cvxUl(cvxLines(d.interests).map(E)),lang=cvxUl(cvxLines(d.languages).map(E));
var side2=m.side2=="interests"?cvxSec(L.interests,int):cvxSec(L.strengths,str);
var main=cvxSec(m.sum,cvxBlock(d.profile,1))+cvxSec(m.pi,persT)+cvxSec(m.edu,cvxBlock(d.education))+cvxSec(m.exp,cvxBlock(d.experience));
var cls="cv x x-"+lay+" t-"+id+" lg-"+m.lang;
if(lay=="xl"||lay=="xr"){
var aside='<aside class="xa">'+ph+cvxSec(L.contact,contact,"cc")+cvxSec(L.skills,skills)+side2+cvxSec(L.languages,lang)+"</aside>";
var body='<div class="xb"><header class="xhd"><h2>'+name+'</h2><div class="ap">'+(pos?L.apply+(m.lang=="en"?": ":" ៖ ")+pos:"")+'</div></header><div class="xbody">'+main+"</div></div>";
return '<div class="'+cls+'">'+(lay=="xl"?aside+body:body+aside)+"</div>"}
// xs ជួរតែមួយ
var rows=function(a){return '<table class="kv hk">'+a.filter(function(r){return r[1]}).map(function(r){return '<tr><td>'+L[r[0]]+'</td><td class="v">'+E(r[1])+"</td></tr>"}).join("")+"</table>"};
var info=rows([["phone",d.phone],["email",d.email],["address",d.address],["apply",d.position]]);
var head;
if(m.royal)head='<div class="nat"><b>ព្រះរាជាណាចក្រកម្ពុជា</b><b>ជាតិ សាសនា ព្រះមហាក្សត្រ</b><span>❖</span></div><h2 class="ttl">ប្រវត្តិរូបសង្ខេប</h2><div class="xt"><div class="xi">'+rows([["name",d.name],["phone",d.phone],["email",d.email],["address",d.address],["apply",d.position]])+"</div>"+ph+"</div>";
else head='<div class="xt">'+ph+'<div class="xi"><h2>'+name+"</h2>"+info+"</div></div>";
var tail=cvxSec(L.skills,skills.replace('class="sl"','class="sl inl"'))+cvxSec(L.languages,lang.replace('class="sl"','class="sl inl"'))+cvxSec(L.ref,cvxBlock(d.reference,1))+cvxSec(L.decl,"<p>"+L.declText+"</p>");
var m2=cvxSec(m.sum,cvxBlock(d.profile,1))+cvxSec(m.pi,persT)+cvxSec(m.edu,cvxBlock(d.education))+cvxSec(m.exp,cvxBlock(d.experience));
return '<div class="'+cls+'">'+head+m2+tail+"</div>"}
