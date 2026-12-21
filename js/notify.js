// ជូនដំណឹង Telegram (តាមរយៈ /api/notify ដើម្បីមិនបង្ហាញ Token)
function notifyOrder(id){
var call=(async function(){try{var h=await authHeader();h["Content-Type"]="application/json";await fetch("/api/notify",{method:"POST",headers:h,body:JSON.stringify({order_id:id})})}catch(e){}})();
return Promise.race([call,new Promise(function(r){setTimeout(r,3500)})])}
async function testTg(){try{var h=await authHeader();h["Content-Type"]="application/json";
var r=await fetch("/api/notify",{method:"POST",headers:h,body:JSON.stringify({test:true})});var j=await r.json();
toast(j.ok?"បានផ្ញើសារសាកល្បងទៅ Telegram":"មិនទាន់ភ្ជាប់៖ "+(j.hint||j.error||"ពិនិត្យ Environment Variables"))}catch(e){fail(e)}}
