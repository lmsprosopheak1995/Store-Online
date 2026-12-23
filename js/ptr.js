// ទាញចុះដើម្បី Refresh (Pull-to-refresh) សម្រាប់ទូរស័ព្ទ Android និង iPhone
// Refresh តែទិន្នន័យ (ផលិតផល ម៉ូដែល ការទិញ) មិនបាត់កន្ត្រក ឬអ្វីដែលកំពុងវាយ
async function softRefresh(){var v=S.view;
try{await refreshUser();await loadProducts();await loadCvTemplates();
if(S.user&&(v=="orders"||v=="builder"||v=="detail"||v=="shop"||v=="cart"))await loadPremium();
if(v=="orders"&&S.user)await loadOrders();if(v=="admin"&&S.admin)await loadAdmin();
// ទំព័រដែលមានទម្រង់កំពុងបំពេញ៖ មិន render ឡើងវិញ ដើម្បីកុំឱ្យបាត់អ្វីដែលបានវាយ
var busy=v=="builder"||v=="checkout"||v=="login"||(v=="admin"&&($("an")&&$("an").value||S.aiEd||(S.aiOpts&&S.aiOpts.length)||($("aip")&&$("aip").value)||($("af")&&$("af").files&&$("af").files.length)));
if(busy){nav();if(v=="builder")cvLive()}else{var y=window.scrollY;render();window.scrollTo(0,y)}
toast("បាន Refresh រួចរាល់")}catch(e){toast("Refresh មិនបាន សូមពិនិត្យអ៊ីនធឺណិត")}}
(function(){
if(!("ontouchstart" in window))return;
var TH=64,sy=0,sx=0,dy=0,on=false,busy=false,el=null;
function ind(){if(el)return el;el=document.createElement("div");el.id="ptr";el.setAttribute("aria-hidden","true");el.innerHTML='<span class="ptri">↓</span><span class="ptrt"></span>';document.body.appendChild(el);return el}
function show(d,state){var e=ind();e.style.transform="translate(-50%,"+(d-60)+"px)";e.style.opacity=Math.min(1,d/30);e.className=state||"";e.querySelector(".ptrt").textContent=state=="go"?"លែងដើម្បី Refresh":state=="load"?"កំពុង Refresh...":"ទាញចុះដើម្បី Refresh";e.querySelector(".ptri").style.transform=state=="go"?"rotate(180deg)":""}
function hide(){if(!el)return;el.style.transition="transform .25s,opacity .25s";el.style.transform="translate(-50%,-60px)";el.style.opacity=0;setTimeout(function(){if(el)el.style.transition=""},300)}
function skip(t){return t.closest&&t.closest("input,textarea,select,[contenteditable],.pov,.scroll,.nogo")}
document.addEventListener("touchstart",function(e){on=false;dy=0;if(busy||e.touches.length!=1||window.scrollY>0||document.body.dataset.lock||skip(e.target))return;sy=e.touches[0].clientY;sx=e.touches[0].clientX;on=true},{passive:true});
document.addEventListener("touchmove",function(e){if(!on||busy)return;var t=e.touches[0],d=t.clientY-sy;
if(Math.abs(t.clientX-sx)>Math.abs(d)&&d<30){on=false;return}
if(d<=0||window.scrollY>0){dy=0;if(el)hide();return}
dy=d*0.5;if(e.cancelable)e.preventDefault();show(Math.min(dy,90),dy>=TH?"go":"")},{passive:false});
document.addEventListener("touchend",function(){if(!on||busy){return}on=false;
if(dy>=TH){busy=true;show(TH,"load");softRefresh().then(function(){busy=false;hide()},function(){busy=false;hide()})}else if(el)hide();dy=0});
document.addEventListener("touchcancel",function(){on=false;dy=0;if(el&&!busy)hide()});
})();
