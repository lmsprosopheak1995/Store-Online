// Admin៖ ទាញយក Poster ជារូប PNG សម្រាប់បង្ហោះលក់ (ប្រើ html2canvas ផ្ទុកតែពេលចុចប៊ូតុង)
var H2C_URL="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";
function loadH2c(){if(window.html2canvas)return Promise.resolve();
return new Promise(function(ok,no){var s=document.createElement("script");s.src=H2C_URL;s.onload=ok;s.onerror=function(){no(new Error("html2canvas"))};document.head.appendChild(s)})}
function posterTexts(p){p=Number(p)||0;return p>0?["តម្លៃត្រឹមតែ",priceTxt(p)]:["ឥតគិតថ្លៃ",""]}
// ប្តូរតម្លៃលើ Poster (ក្នុងផ្ទាំងមើល)
function posterPrice(){var v=$("ppin").value,t=posterTexts(v);$("ppl").textContent=t[0];$("ppm").textContent=t[1];$("ppm").style.display=t[1]?"":"none"}
async function posterPng(id){var b=$("pdl");if(b.disabled)return;b.disabled=true;var old=b.textContent;b.textContent="កំពុងបង្កើតរូប...";
var P=null;
try{await loadH2c();try{await document.fonts.load('24px "Moul"','តម្លៃ');await document.fonts.load('700 24px "Noto Sans Khmer"','តម្លៃ');await document.fonts.ready}catch(e){}
var price=$("ppin")?$("ppin").value:0,t=posterTexts(price);
var ct=[];if(CONFIG.PHONE)ct.push("☎ "+CONFIG.PHONE);if(CONFIG.TELEGRAM_URL&&CONFIG.TELEGRAM_URL.indexOf("yourname")<0)ct.push("Telegram: "+CONFIG.TELEGRAM_URL.replace(/^https?:\/\//,""));
P=document.createElement("div");P.className="pexp";
P.innerHTML='<div class="pe-cv"><div class="pe-in">'+cvHtml(CV_SAMPLE,id)+'</div></div><div class="pe-r"><div class="pe-p">'+t[0]+'</div>'+(t[1]?'<div class="pe-m">'+t[1]+'</div>':"")+
'<div class="pe-box"><b>ទទួលបាន File PDF &amp; Word</b><div class="pe-f"><i>'+PDF_IC+'</i><span>+</span><i>'+WORD_IC+'</i></div><div class="pe-u">• ធ្វើលឿនរហ័ស &nbsp; • តម្លៃសមរម្យ</div></div>'+
'<div class="pe-s">'+esc(CONFIG.SHOP_NAME||"")+'</div>'+(ct.length?'<div class="pe-c">'+ct.map(esc).join("<br>")+"</div>":"")+"</div>";
document.body.appendChild(P);
// html2canvas วาดរូប SVG មិនបាន៖ បម្លែងទៅ PNG ជាមុន
await Promise.all([].map.call(P.querySelectorAll('img[src^="data:image/svg"]'),function(im){return new Promise(function(ok){var m=new Image();m.onload=function(){try{var c=document.createElement("canvas");c.width=c.height=480;c.getContext("2d").drawImage(m,0,0,480,480);im.src=c.toDataURL("image/png")}catch(e){}ok()};m.onerror=ok;m.src=im.src})}));
await new Promise(function(r){setTimeout(r,200)});
var cv=await html2canvas(P,{scale:1,backgroundColor:"#3b5a47",useCORS:true,logging:false,width:1500,height:1250});
var blob=await new Promise(function(r){cv.toBlob(r,"image/png")});
var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="poster-"+id+".png";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);toast("បានទាញយក Poster")}
catch(e){toast("បង្កើត Poster មិនបាន៖ "+(e.message||"ត្រូវមានអ៊ីនធឺណិត"))}
if(P&&P.parentNode)P.remove();b.disabled=false;b.textContent=old}
