// ទូទាត់ និងបង្កើតការបញ្ជាទិញ (create_order)
function checkout(){if(!S.cart.length)return cart();var svc=svcIds().length>0;
return '<h1>ទូទាត់ប្រាក់</h1><div class="two"><div><div class="panel"><div class="fld"><label for="nm">ឈ្មោះ</label><input id="nm"></div><div class="fld"><label for="ct">លេខទូរស័ព្ទ ឬ Telegram (សម្រាប់ទំនាក់ទំនង)</label><input id="ct"></div><h2>វិធីទូទាត់</h2>'+
METHODS.map(function(m,i){return '<label class="pay"><input type="radio" name="pm" value="'+m[0]+'"'+(i==0?" checked":"")+'>'+m[1]+'</label>'}).join("")+'</div>'+
(svc?'<div class="panel"><h2>ព័ត៌មានសម្រាប់ Admin ធ្វើ CV ឱ្យ</h2><p class="sub">បំពេញឱ្យបានច្រើនតាមដែលអាច (ត្រូវការយ៉ាងហោចណាស់ ឈ្មោះ និងមុខតំណែង)។</p>'+cvForm(S.cvData,null,true)+'</div>':"")+'</div>'+
'<div class="panel"><h2>សរុប</h2>'+S.cart.map(function(id){var p=prod(id);return '<div class="line"><span class="grow">'+esc(p.name)+(svcOn(id)?' <span class="cat">+ សេវា Admin '+money(p.service_price)+'</span>':"")+'</span>'+money(Number(p.price)+(svcOn(id)?Number(p.service_price):0))+'</div>'}).join("")+
'<div class="price" style="margin:12px 0">'+money(total())+'</div><button id="ob" class="btn" style="width:100%" onclick="order()">បញ្ជាទិញ</button></div></div>'}
async function order(){var nm=$("nm").value.trim(),ct=$("ct").value.trim();if(!nm||!ct)return toast("សូមបំពេញឈ្មោះ និងទំនាក់ទំនង");
var svc=svcIds(),info=null;
if(svc.length){info=cvRead();if(!info.name||!info.position)return toast("សូមបំពេញយ៉ាងហោចណាស់ ឈ្មោះ និងមុខតំណែងសម្រាប់ CV");S.cvData=info;try{localStorage.setItem("cvdata",JSON.stringify(info))}catch(e){}}
var m=document.querySelector("input[name=pm]:checked").value;$("ob").disabled=true;
var r=await db.rpc("create_order",{p_items:S.cart,p_name:nm,p_contact:ct,p_method:m,p_service:svc,p_info:info});
if(r.error){$("ob").disabled=false;return fail(r.error)}
S.cart=[];S.service=[];saveCart();S.lastOrder=r.data;
await notifyOrder(r.data);
if(m=="payway"){try{await payNow(r.data);return}catch(e){fail(e);return go("orders")}}
go("done")}
function done(){return '<h1>បានទទួលការបញ្ជាទិញ #'+esc(S.lastOrder)+'</h1><div class="panel"><p>'+esc(CONFIG.PAY_NOTE)+'</p><p class="sub">បន្ទាប់ពី Admin អនុម័តការទូទាត់ ប៊ូតុងទាញយកនឹងបើកក្នុង "ការទិញរបស់ខ្ញុំ"។</p><button class="btn" onclick="go(\'orders\')">មើលការទិញរបស់ខ្ញុំ</button></div>'}
