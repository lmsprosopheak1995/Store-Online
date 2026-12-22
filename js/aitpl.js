// ម៉ូដែល CV ដែល AI បង្កើត៖ ទាញពី Database, ផ្ទាំង Admin បង្កើត/រក្សាទុក/លុប
var AI_HEX=/^#[0-9a-f]{6}$/i;
S.cvCustom=[];S.aiOpts=[];
async function loadCvTemplates(){var r=await db.from("cv_templates").select("*").eq("active",true).order("id");
if(r.error||!r.data)return;CV_TEMPLATES=CV_TEMPLATES.filter(function(t){return!t[4]});S.cvCustom=r.data;
r.data.forEach(function(x){CV_TEMPLATES.push(["ai"+x.id,x.name,x.tier,x.layout,x.spec])});
if(!cvTpl(S.cvTpl))S.cvTpl="classic"}
// class + style សម្រាប់ម៉ូដែល AI (ត្រួតពិនិត្យ Hex មុនដាក់ក្នុង style)
function cvSpecAttr(T){var s=T[4];if(!s)return{cls:"",st:""};var st="",v=function(k,n){if(AI_HEX.test(s[n]||""))st+=k+":"+s[n]+";"};
v("--a","a");v("--b","b");v("--hd","hd");v("--hdt","hdt");v("--hp","hp");v("background","bg");
return{cls:" h-"+(["underline","bar","caps","plain"].indexOf(s.heading)>=0?s.heading:"underline")+" f-"+(s.font=="serif"?"serif":"sans")+(T[3]=="band"&&AI_HEX.test(s.hd||"")?" hdfill":""),st:st?' style="'+st+'"':""}}
var AI_IDEAS=["ពណ៌ខៀវទឹកសមុទ្រ សម្រាប់អ្នកគណនេយ្យ ស្អាតទាន់សម័យ","ពណ៌បៃតង សម្រាប់គ្រូបង្រៀន មើលទៅទន់ភ្លន់","ខ្មៅ និងមាស សម្រាប់អ្នកគ្រប់គ្រងជាន់ខ្ពស់ ទំនើប","ពណ៌ស្វាយ សម្រាប់អ្នករចនា (Designer) ច្នៃប្រឌិត"];
function aiPanel(){
return '<div class="panel"><h2>✨ AI បង្កើតម៉ូដែល CV</h2><p class="sub">ពិពណ៌នាម៉ូដែលដែលចង់បាន (ពណ៌ វិជ្ជាជីវៈ អារម្មណ៍) ហើយ AI នឹងស្នើ ៣ ម៉ូដែលឱ្យជ្រើស។</p>'+
'<div class="fld"><label for="aip">ពិពណ៌នា</label><textarea id="aip" rows="2" maxlength="400" placeholder="ឧ. ពណ៌ខៀវទឹកសមុទ្រ សម្រាប់អ្នកគណនេយ្យ ស្អាតទាន់សម័យ"></textarea></div>'+
'<div class="tools">'+AI_IDEAS.map(function(t,i){return '<button class="chip" type="button" onclick="$(\'aip\').value=AI_IDEAS['+i+']">'+esc(t.split(" សម្រាប់")[0])+' · '+esc((t.split("សម្រាប់")[1]||"").split(" ")[0])+'</button>'}).join("")+'</div>'+
'<div class="formfoot"><button id="aib" class="btn lg" onclick="aiGen()">✨ បង្កើតជាមួយ AI</button></div><div id="aio">'+aiOptsHtml()+'</div><div id="aie">'+aiEditHtml()+'</div>'+aiListHtml()+'</div>'}
function aiOptsHtml(){if(!S.aiOpts.length)return"";
return '<div class="gal aigal">'+S.aiOpts.map(function(sp,i){var T=["aiprev"+i,sp.name,"premium",sp.layout,sp];
return '<div class="gcard"><div class="thumb"><div class="tin">'+cvHtml(CV_SAMPLE,T)+'</div></div><div class="fld"><label for="ain'+i+'">ឈ្មោះម៉ូដែល</label><input id="ain'+i+'" value="'+esc(sp.name)+'" maxlength="40"></div>'+
'<div class="fld"><label for="ait'+i+'">ប្រភេទ</label><select id="ait'+i+'"><option value="premium">★ Premium</option><option value="free">Free</option></select></div>'+
'<button class="btn" onclick="aiSave('+i+')">រក្សាទុកម៉ូដែលនេះ</button></div>'}).join("")+'</div>'}
function aiListHtml(){if(!S.cvCustom.length)return"";
return '<h3 style="margin:22px 0 8px">ម៉ូដែល AI ដែលបានរក្សាទុក ('+S.cvCustom.length+')</h3><div class="aiused">'+S.cvCustom.map(function(x){
return '<div class="aiitem"><span class="sw" style="background:'+(AI_HEX.test((x.spec||{}).a||"")?x.spec.a:"#ccc")+'"></span><span class="grow">'+esc(x.name)+' <span class="tag '+(x.tier=="premium"?"premium":"paid")+'">'+(x.tier=="premium"?"★ Premium":"Free")+'</span></span><button class="btn ghost sm" onclick="aiDel('+x.id+')">លុប</button></div>'}).join("")+'</div>'}
async function aiGen(){var p=$("aip").value.trim();if(p.length<3)return toast("សូមពិពណ៌នាម៉ូដែលដែលចង់បាន");
var b=$("aib");b.disabled=true;b.textContent="កំពុងបង្កើត...";
try{var h=await authHeader();h["Content-Type"]="application/json";var r=await fetch("/api/ai-template",{method:"POST",headers:h,body:JSON.stringify({prompt:p})});
var j=await r.json().catch(function(){return{}});if(!r.ok)throw new Error(j.error||("កំហុស "+r.status));
S.aiOpts=j.templates||[];$("aio").innerHTML=aiOptsHtml();fitThumbs()}catch(e){toast(e.message||"AI មានបញ្ហា")}
b.disabled=false;b.textContent="✨ បង្កើតជាមួយ AI"}
async function aiSave(i){var sp=S.aiOpts[i];if(!sp)return;var nm=$("ain"+i).value.trim().slice(0,40);if(!nm)return toast("សូមដាក់ឈ្មោះម៉ូដែល");
var o=Object.assign({},sp,{name:nm});
var r=await db.from("cv_templates").insert({name:nm,layout:o.layout,tier:$("ait"+i).value,spec:o});if(r.error)return fail(r.error);
S.aiOpts.splice(i,1);await loadCvTemplates();toast("បានរក្សាទុកម៉ូដែល");render()}
async function aiDel(id){if(!confirm("លុបម៉ូដែលនេះ?"))return;var r=await db.from("cv_templates").update({active:false}).eq("id",id);if(r.error)return fail(r.error);await loadCvTemplates();render()}

// ===== Admin កែម៉ូដែល AI (ពណ៌ដោយដៃ + ឱ្យ AI កែ) =====
S.aiEd=null;
function aiLum(h){var c=[1,3,5].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]}
function aiCon(a,b){var x=aiLum(a),y=aiLum(b);return(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
function aiEditOpen(id){var x=S.cvCustom.filter(function(r){return r.id==id})[0];if(!x)return;
S.aiEd={id:x.id,name:x.name,tier:x.tier,spec:JSON.parse(JSON.stringify(x.spec||{}))};var e=S.aiEd.spec;
e.layout=x.layout;e.hd=e.hd||(x.layout=="hero"?e.b:null);$("aie").innerHTML=aiEditHtml();fitThumbs();aiEdPrev();$("aie").scrollIntoView({behavior:"smooth",block:"start"})}
function aiEditHtml(){var d=S.aiEd;if(!d)return"";var e=d.spec,hex=function(k,def){return AI_HEX.test(e[k]||"")?e[k]:def};
var sel=function(id,opts,v){return '<select id="'+id+'" onchange="aiEdChange()">'+opts.map(function(o){return '<option value="'+o[0]+'"'+(o[0]==v?" selected":"")+'>'+o[1]+'</option>'}).join("")+'</select>'};
var col=function(id,lab,v){return '<div class="fld"><label for="'+id+'">'+lab+'</label><input type="color" id="'+id+'" value="'+v+'" oninput="aiEdChange()"></div>'};
return '<div class="aied"><h3>កែម៉ូដែល៖ '+esc(d.name)+'</h3><div class="two bld"><div>'+
'<div class="afm two"><div class="fld"><label for="aed_name">ឈ្មោះ</label><input id="aed_name" value="'+esc(d.name)+'" maxlength="40" oninput="aiEdChange()"></div><div class="fld"><label for="aed_tier">ប្រភេទ</label>'+sel("aed_tier",[["premium","★ Premium"],["free","Free"]],d.tier)+'</div>'+
'<div class="fld"><label for="aed_layout">Layout</label>'+sel("aed_layout",[["band","ក្បាលធម្មតា"],["hero","ក្បាលពណ៌ + រូប"],["side","ជួរចំហៀង + រូប"]],e.layout)+'</div>'+
'<div class="fld"><label for="aed_heading">ចំណងជើងផ្នែក</label>'+sel("aed_heading",[["underline","គូសបន្ទាត់ក្រោម"],["bar","របារខាងឆ្វេង"],["caps","អក្សរធំ"],["plain","ធម្មតា"]],e.heading||"underline")+'</div>'+
'<div class="fld"><label for="aed_font">ពុម្ពអក្សរ</label>'+sel("aed_font",[["sans","Sans (ទំនើប)"],["serif","Serif (បុរាណ)"]],e.font||"sans")+'</div></div>'+
'<div class="colrow">'+col("aed_a","ពណ៌ចម្បង",hex("a","#2b50aa"))+col("aed_b","ពណ៌ចំណងជើង",hex("b","#14213d"))+col("aed_bg","ផ្ទៃទំព័រ",hex("bg","#ffffff"))+col("aed_hd","ពណ៌ក្បាល",hex("hd",hex("b","#14213d")))+col("aed_hp","ពណ៌គូសបញ្ជាក់លើក្បាល",hex("hp",hex("a","#2b50aa")))+'</div>'+
'<label class="opt"><input type="checkbox" id="aed_hdon" onchange="aiEdChange()"'+(e.hd?" checked":"")+'><span><b>ប្រើក្បាលពណ៌</b><small>សម្រាប់ Layout "ក្បាលធម្មតា"; "ក្បាលពណ៌ + រូប" ប្រើជានិច្ច</small></span></label>'+
'<p class="hint" id="aed_warn"></p>'+
'<div class="fld" style="margin-top:12px"><label for="aed_ai">✨ ឱ្យ AI កែ</label><input id="aed_ai" placeholder="ឧ. ធ្វើឱ្យពណ៌ស្រាលជាងនេះ / ប្ដូរទៅជួរចំហៀង"></div><button class="btn ghost" id="aed_aib" onclick="aiEdRefine()">✨ ឱ្យ AI កែ</button>'+
'<div class="formfoot"><button class="btn ghost" onclick="aiEdClose()">បោះបង់</button><button class="btn" onclick="aiEdSave()">រក្សាទុកការកែ</button></div></div>'+
'<div><div class="thumb"><div class="tin" id="aiep"></div></div></div></div></div>'}
function aiEdRead(){var d=S.aiEd,e=d.spec,g=function(i){return $(i).value};
d.name=g("aed_name").trim().slice(0,40)||d.name;d.tier=g("aed_tier");e.name=d.name;e.layout=g("aed_layout");e.heading=g("aed_heading");e.font=g("aed_font");
e.a=g("aed_a");e.b=g("aed_b");e.bg=g("aed_bg");var hd=e.layout=="hero"||(e.layout=="band"&&$("aed_hdon").checked);
e.hd=hd?g("aed_hd"):null;e.hp=hd?g("aed_hp"):null;e.hdt=hd?(aiCon(e.hd,"#ffffff")>=aiCon(e.hd,"#111111")?"#ffffff":"#111111"):null;
if(aiLum(e.bg)<0.85)e.bg="#ffffff"}
function aiEdPrev(){var d=S.aiEd;if(!d)return;$("aiep").innerHTML=cvHtml(CV_SAMPLE,["aiedit",d.name,d.tier,d.spec.layout,d.spec]);fitThumbs();
var e=d.spec,w=[];if(aiCon(e.a,"#ffffff")<(e.layout=="side"?4.5:3))w.push("ពណ៌ចម្បងស្រាលពេក អក្សរ/បន្ទាត់អាចមើលមិនសូវឃើញ");if(aiCon(e.b,"#ffffff")<4.5)w.push("ពណ៌ចំណងជើងស្រាលពេក");
if(e.hd&&aiCon(e.hp||e.a,e.hd)<3)w.push("ពណ៌គូសបញ្ជាក់លើក្បាលមិនសូវលេចធ្លោ");$("aed_warn").textContent=w.length?"⚠ "+w.join(" · "):""}
function aiEdChange(){if(!S.aiEd)return;aiEdRead();aiEdPrev()}
function aiEdClose(){S.aiEd=null;$("aie").innerHTML=""}
async function aiEdSave(){var d=S.aiEd;if(!d)return;aiEdRead();var o=Object.assign({},d.spec,{name:d.name});
var r=await db.from("cv_templates").update({name:d.name,layout:o.layout,tier:d.tier,spec:o}).eq("id",d.id);if(r.error)return fail(r.error);
S.aiEd=null;await loadCvTemplates();toast("បានរក្សាទុកការកែ");render()}
async function aiEdRefine(){var p=$("aed_ai").value.trim();if(p.length<3)return toast("សូមវាយអ្វីដែលចង់ឱ្យ AI កែ");aiEdRead();
var b=$("aed_aib");b.disabled=true;b.textContent="កំពុងកែ...";
try{var h=await authHeader();h["Content-Type"]="application/json";var r=await fetch("/api/ai-template",{method:"POST",headers:h,body:JSON.stringify({prompt:p,base:S.aiEd.spec})});
var j=await r.json().catch(function(){return{}});if(!r.ok)throw new Error(j.error||("កំហុស "+r.status));
var n=(j.templates||[])[0];if(n){S.aiEd.spec=n;S.aiEd.name=S.aiEd.name;n.name=S.aiEd.name;$("aie").innerHTML=aiEditHtml();aiEdPrev();toast("AI បានកែរួច មើលលទ្ធផល ហើយចុចរក្សាទុក")}}
catch(e){toast(e.message||"AI មានបញ្ហា")}
var b2=$("aed_aib");if(b2){b2.disabled=false;b2.textContent="✨ ឱ្យ AI កែ"}}

// ===== អតិថិជន៖ ឱ្យ AI ជួយសរសេរ CV =====
S.aiUndo={};try{S.aiLang=localStorage.getItem("ailang")||"km"}catch(e){S.aiLang="km"}
function aiLangCtl(){return '<div class="ailang"><span>✨ ភាសាដែល AI សរសេរ៖</span><div class="seg">'+[["km","ខ្មែរ"],["en","English"]].map(function(l){return '<button type="button" class="'+(S.aiLang==l[0]?"on":"")+'" onclick="aiSetLang(\''+l[0]+'\')">'+l[1]+'</button>'}).join("")+'</div></div>'}
function aiSetLang(l){S.aiLang=l;try{localStorage.setItem("ailang",l)}catch(e){}[].forEach.call(document.querySelectorAll(".ailang .seg button"),function(b){b.classList.toggle("on",b.textContent==(l=="km"?"ខ្មែរ":"English"))})}
async function aiWrite(field){var el=$("cv_"+field),pos=$("cv_position"),btn=$("aibtn_"+field);if(!el||btn.disabled)return;
var text=el.value.trim(),position=pos?pos.value.trim():"";
if(field=="experience"&&text.length<5)return toast("សូមបញ្ចូលបទពិសោធន៍ជាមុនសិន ដើម្បីឱ្យ AI ជួយកែសម្រួល");
if(!text&&!position)return toast("សូមបំពេញ មុខតំណែងដែលចង់បាន ជាមុនសិន");
var old=btn.textContent;btn.disabled=true;btn.textContent="កំពុងសរសេរ...";
try{var h=await authHeader();h["Content-Type"]="application/json";var r=await fetch("/api/ai-cv",{method:"POST",headers:h,body:JSON.stringify({field:field,text:text,position:position,lang:S.aiLang})});
var j=await r.json().catch(function(){return{}});
if(r.status==401)throw new Error("សូមចូលគណនីមុន ដើម្បីប្រើ AI");if(!r.ok)throw new Error(j.error||("កំហុស "+r.status));
S.aiUndo[field]=el.value;el.value=j.text;el.dispatchEvent(new Event("input"));$("aiu_"+field).hidden=false;toast("AI បានសរសេររួច សូមពិនិត្យ និងកែតាមចិត្ត")}
catch(e){toast(e.message||"AI មានបញ្ហា")}
btn.disabled=false;btn.textContent=old}
function aiUndo(field){var el=$("cv_"+field);if(el&&S.aiUndo[field]!==undefined){el.value=S.aiUndo[field];el.dispatchEvent(new Event("input"));$("aiu_"+field).hidden=true}}
