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
'<div class="formfoot"><button id="aib" class="btn lg" onclick="aiGen()">✨ បង្កើតជាមួយ AI</button></div><div id="aio">'+aiOptsHtml()+'</div>'+aiListHtml()+'</div>'}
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
