// ABA PayWay៖ ទៅទំព័រទូទាត់ និងពិនិត្យលទ្ធផលពេលត្រឡប់មកវិញ
async function authHeader(){var s=(await db.auth.getSession()).data.session;return {Authorization:"Bearer "+s.access_token}}
async function payNow(orderId){
var h=await authHeader();h["Content-Type"]="application/json";
var r=await fetch("/api/payway-create",{method:"POST",headers:h,body:JSON.stringify({order_id:orderId})});
var j=await r.json();if(!r.ok)throw new Error(j.error||"PayWay error");
var f=document.createElement("form");f.method="POST";f.action=j.action;f.enctype="multipart/form-data";
Object.keys(j.fields).forEach(function(k){var i=document.createElement("input");i.type="hidden";i.name=k;i.value=j.fields[k];f.appendChild(i)});
document.body.appendChild(f);f.submit()}
async function checkReturn(){var q=new URLSearchParams(location.search),paid=q.get("paid"),cancel=q.get("cancel");
if(!paid&&!cancel)return;history.replaceState(null,"",location.pathname);if(!S.user)return;
if(cancel){toast("បានបោះបង់ការទូទាត់ អាចបង់ម្តងទៀតក្នុង ការទិញរបស់ខ្ញុំ");return go("orders")}
try{var r=await fetch("/api/payway-status?order="+encodeURIComponent(paid),{headers:await authHeader()});var j=await r.json();
toast(j.status=="paid"?"ទូទាត់ជោគជ័យ អាចទាញយកបានហើយ":"កំពុងរង់ចាំការបញ្ជាក់ពី ABA សូមពិនិត្យម្តងទៀតបន្តិចក្រោយ")}catch(e){fail(e)}
go("orders")}
