// ទាញយក CV ជា Word (.docx) ក្នុង Browser (ផ្ទុក Library docx តែពេលចុចប៊ូតុង)
var DOCX_URL="https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js";
function loadDocx(){if(window.docx)return Promise.resolve();
return new Promise(function(ok,no){var s=document.createElement("script");s.src=DOCX_URL;s.onload=ok;s.onerror=function(){no(new Error("docx"))};document.head.appendChild(s)})}
function wHex(v,def){v=String(v||"").trim();if(/^#[0-9a-f]{3}$/i.test(v))v="#"+v[1]+v[1]+v[2]+v[2]+v[3]+v[3];return /^#[0-9a-f]{6}$/i.test(v)?v.slice(1).toUpperCase():def}
function wLum(h){var c=[0,2,4].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]}
function wOn(bg){return wLum(bg)>0.5?"1F1F1F":"FFFFFF"}
// ពណ៌ + layout ពីម៉ូដែល (អានពី CSS ឬ spec របស់ AI)
function wCfg(T){var id=T[0],sp=T[4],lay=T[3],c={};
if(sp){c={a:wHex(sp.a,"2B50AA"),b:wHex(sp.b,"14213D"),hd:wHex(sp.hd,""),sb:wHex(sp.a,"2B50AA"),serif:sp.font=="serif"}}
else{var el=document.createElement("div");el.className="cv t-"+id;el.style.display="none";document.body.appendChild(el);var cs=getComputedStyle(el),g=function(k){return cs.getPropertyValue(k)};
c={a:wHex(g("--a"),"2B50AA"),b:wHex(g("--b"),"14213D"),hd:wHex(g("--hd")||g("--hb"),""),sb:wHex(g("--sb"),wHex(g("--a"),"2B50AA")),serif:id=="plain"?false:/serif|Georgia/i.test(cs.fontFamily)&&false};document.body.removeChild(el)}
c.kind=lay=="side"||lay=="xl"?"L":lay=="xr"?"R":lay=="hero"?"B":lay=="xs"?"M":(c.hd&&sp?"B":"M");
if(lay=="side")c.sb=c.a;if(lay=="hero")c.hd=c.hd||c.b;if(c.kind=="B"&&!c.hd)c.hd=c.b;
if(id=="corner"||id=="panel"&&false)c.sbText="222222";return c}
function wLabels(T){var m=window.CVX_META&&CVX_META[T[0]];
if(m){var L=CVX_LBL[m.lang];return{x:true,L:L,sum:m.sum,pi:m.pi,edu:m.edu,exp:m.exp,side2:m.side2,xs:T[3]=="xs",royal:!!m.royal,lang:m.lang}}
return{x:false,L:CVX_LBL.km,sum:"ការណែនាំខ្លួន / Profile",edu:"ការអប់រំ / Education",exp:"បទពិសោធន៍ការងារ / Experience",lang:"km",
contact:"ទំនាក់ទំនង",skills:"ជំនាញ / Skills",languages:"ភាសា / Languages"}}
function wPhoto(d,size){if(!cvPhotoOk(d.photo)||!/^data:image\/(jpeg|png)/.test(d.photo))return null;
var b=atob(d.photo.split(",")[1]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
return new docx.ImageRun({data:a,transformation:{width:size,height:size},type:/png/.test(d.photo.slice(0,20))?"png":"jpg"})}
function wBuild(d,T){var D=docx,cfg=wCfg(T),lb=wLabels(T),L=lb.L,F=lb.lang=="en"?"Arial":"Arial",serif=cfg.serif;
var font={ascii:F,hAnsi:F,cs:"Khmer UI",eastAsia:"Khmer UI"};
var run=function(x,o){o=o||{};return new D.TextRun({text:String(x),font:font,size:o.size||20,bold:o.bold,color:o.color||"222222",italics:false})};
var P=function(x,o){o=o||{};return new D.Paragraph({alignment:o.align,spacing:{before:o.before||0,after:o.after===undefined?60:o.after,line:o.line||300},border:o.border,children:[run(x,o)]})};
var H=function(x,c,o){o=o||{};return P(x.toUpperCase?x:x,{bold:true,size:24,color:c,before:o.before===undefined?240:o.before,after:90,border:{bottom:{style:D.BorderStyle.SINGLE,size:8,color:c,space:2}}})};
var B=function(x,c){return new D.Paragraph({numbering:{reference:"b",level:0},spacing:{after:40,line:300},children:[run(x,{color:c})]})};
var block=function(t,plain,c){var o=[];String(t||"").split("\n").map(function(s){return s.trim()}).filter(Boolean).forEach(function(l){
if(l.charAt(0)=="-")o.push(B(l.replace(/^-\s*/,""),c||"222222"));else o.push(P(l,{bold:!plain,color:c||"222222",after:plain?60:20,before:plain?0:80}))});return o};
var lines=function(t){return String(t||"").split("\n").map(function(s){return s.replace(/^-\s*/,"").trim()}).filter(Boolean)};
var items=function(a,c){return a.map(function(x){return P(x,{color:c})})};
var sk=cvSkillItems(d.skills).map(function(i){return i.n});
var cts=[d.phone,d.email,d.telegram,d.address].filter(Boolean);
var NB={style:D.BorderStyle.NONE,size:0,color:"FFFFFF"},NBS={top:NB,bottom:NB,left:NB,right:NB};
var kv=function(rows,w1){var r=rows.filter(function(x){return x[1]});if(!r.length)return[];
return[new D.Table({width:{size:100,type:D.WidthType.PERCENTAGE},columnWidths:[2600,5600],borders:Object.assign({},NBS,{insideHorizontal:NB,insideVertical:NB}),
rows:r.map(function(x){return new D.TableRow({children:[new D.TableCell({width:{size:2600,type:D.WidthType.DXA},borders:NBS,children:[P(x[0],{color:"555555",after:20})]}),new D.TableCell({width:{size:5600,type:D.WidthType.DXA},borders:NBS,children:[P(": "+x[1],{after:20})]})]})})})]};
var pers=function(){if(!lb.x)return[];var r=["gender","dob","pob","nationality","marital","religion","health"].map(function(k){return[L[k],d[k]]});
if(!r.some(function(x){return x[1]}))return[];return kv([[L.name,d.name]].concat(r))};
var A=cfg.a,Bc=cfg.b;
// ផ្នែកមេ
var main=function(c){var o=[];
if(d.profile){o.push(H(lb.sum,A,{before:80}));o=o.concat(block(d.profile,true))}
var pp=pers();if(pp.length){o.push(H(lb.pi,A));o=o.concat(pp)}
if(d.education){o.push(H(lb.edu,A));o=o.concat(block(d.education))}
if(d.experience){o.push(H(lb.exp,A));o=o.concat(block(d.experience))}return o};
var tail=function(){var o=[];if(!lb.xs)return o;
if(sk.length){o.push(H(L.skills,A));o.push(P(sk.join("  •  ")))}
if(d.languages){o.push(H(L.languages,A));o.push(P(lines(d.languages).join("  •  ")))}
if(d.reference){o.push(H(L.ref,A));o=o.concat(block(d.reference,true))}
o.push(H(L.decl,A));o.push(P(L.declText));return o};
var sideBlock=function(c){var o=[],ph=wPhoto(d,110);if(ph)o.push(new D.Paragraph({alignment:D.AlignmentType.CENTER,spacing:{after:200},children:[ph]}));
var hh=function(x){return H(x,c,{before:200})};
if(cts.length){o.push(hh(lb.x?L.contact:lb.contact));o=o.concat(items(cts,c))}
if(sk.length){o.push(hh(lb.x?L.skills:lb.skills));o=o.concat(items(sk,c))}
if(lb.x){var s2=lb.side2=="interests"?d.interests:d.strengths;if(s2){o.push(hh(lb.side2=="interests"?L.interests:L.strengths));o=o.concat(items(lines(s2),c))}}
if(d.languages){o.push(hh(lb.x?L.languages:lb.languages));o=o.concat(items(lines(d.languages),c))}return o};
var head=function(nc,rc,al){var o=[P(d.name||"",{size:60,bold:true,color:nc,align:al,after:40,line:380})];
if(d.position)o.push(P((lb.x?L.apply+": ":"")+d.position,{size:26,color:rc,align:al,after:100}));return o};
var W=11906,SW=3300,MW=W-SW,sec=function(ch,m){return{properties:{page:{size:{width:W,height:16838},margin:m}},children:ch}};
var tail1=function(){return new D.Paragraph({spacing:{before:0,after:0,line:20},children:[new D.TextRun({text:"",size:2})]})};
var cell=function(w,fill,kids,o){o=o||{};return new D.TableCell({width:{size:w,type:D.WidthType.DXA},columnSpan:o.span,borders:NBS,shading:fill?{type:D.ShadingType.CLEAR,fill:fill,color:"auto"}:undefined,margins:{top:o.mt===undefined?450:o.mt,bottom:350,left:o.ml||450,right:o.mr||450},children:kids})};
var secs;
if(cfg.kind=="M"){var kids=[],ph=wPhoto(d,100);
if(ph){kids.push(new D.Table({width:{size:100,type:D.WidthType.PERCENTAGE},columnWidths:[1700,7000],borders:Object.assign({},NBS,{insideHorizontal:NB,insideVertical:NB}),rows:[new D.TableRow({children:[new D.TableCell({width:{size:1700,type:D.WidthType.DXA},borders:NBS,children:[new D.Paragraph({children:[ph]})]}),new D.TableCell({width:{size:7000,type:D.WidthType.DXA},borders:NBS,children:head(A,"555555").concat(cts.length?[P(cts.join("  |  "),{color:"555555"})]:[])})]})]}),P("",{after:60}))}
else{kids=head(A,"555555",D.AlignmentType.CENTER).concat(cts.length?[P(cts.join("  |  "),{align:D.AlignmentType.CENTER,color:"555555",after:120,border:{bottom:{style:D.BorderStyle.SINGLE,size:8,color:Bc,space:6}}})]:[])}
secs=[sec(kids.concat(main(),lb.xs?tail():[].concat(sk.length?[H(lb.skills||L.skills,A),P(sk.join("  •  "))]:[],d.languages?[H(lb.languages||L.languages,A),P(lines(d.languages).join("  •  "))]:[])),{top:900,bottom:700,left:1000,right:1000})]}
else{var rows=[],hdTxt=cfg.hd?wOn(cfg.hd):"FFFFFF",sbTxt=cfg.sbText||wOn(cfg.sb||A);
if(cfg.kind=="B"){rows.push(new D.TableRow({height:{value:2200,rule:D.HeightRule.ATLEAST},children:[cell(W,cfg.hd,head(hdTxt,hdTxt).concat(cts.length?[P(cts.join("  |  "),{color:hdTxt})]:[]),{span:2,mt:650,ml:600})]}))}
var sideFill=cfg.kind=="B"?"F3F4F6":cfg.sb,sideTxt=cfg.kind=="B"?"222222":sbTxt;
var mainKids=cfg.kind=="B"?main():head(A,"555555").concat(main()),mc=cell(MW,null,mainKids,{ml:550,mr:550}),sc=cell(SW,sideFill,sideBlock(sideTxt),{mt:550,ml:400,mr:400});
var left=cfg.kind=="L";rows.push(new D.TableRow({height:{value:cfg.kind=="B"?14300:16500,rule:D.HeightRule.ATLEAST},children:left?[sc,mc]:[mc,sc]}));
var cols=left?[SW,MW]:[MW,SW];
secs=[sec([new D.Table({width:{size:W,type:D.WidthType.DXA},columnWidths:cols,borders:Object.assign({},NBS,{insideHorizontal:NB,insideVertical:NB}),rows:rows}),tail1()],{top:0,bottom:0,left:0,right:0})]}
return new D.Document({title:"CV",numbering:{config:[{reference:"b",levels:[{level:0,format:D.LevelFormat.BULLET,text:"•",alignment:D.AlignmentType.LEFT,style:{paragraph:{indent:{left:360,hanging:260}}}}]}]},sections:secs})}
async function wordExport(d,T){if(window.docx_busy)return;window.docx_busy=true;
try{toast("កំពុងរៀបចំ Word...");await loadDocx();var doc=wBuild(d,T);var blob=await docx.Packer.toBlob(doc);
var a=document.createElement("a"),n=String(d.name||"CV").replace(/[^\w\u1780-\u17FF]+/g,"-").slice(0,40)||"CV";a.href=URL.createObjectURL(blob);a.download="CV-"+n+".docx";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);toast("បានទាញយកឯកសារ Word")}
catch(e){toast("ទាញយក Word មិនបាន៖ "+(e.message||"ត្រូវមានអ៊ីនធឺណិត"))}
window.docx_busy=false}
// ប៊ូតុងទាញយកក្នុង Builder
function cvDownload(kind){if(cvLocked(S.cvTpl))return toast("ម៉ូដែលនេះជា Premium សូមទិញ ឬជ្រើសម៉ូដែល Free");
var d=cvRead();S.cvData=d;if(!d.name)return toast("សូមបំពេញឈ្មោះជាមុនសិន");
if(kind=="pdf"){toast("ជ្រើស \"Save as PDF\" ក្នុងបង្អួចបោះពុម្ព");setTimeout(function(){window.print()},400)}else wordExport(d,cvTpl(S.cvTpl)||CV_TEMPLATES[0])}
