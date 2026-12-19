// ទូទាត់ និងបង្កើតការបញ្ជាទិញ (create_order)
function checkout(){return '<h1>ទូទាត់ប្រាក់</h1><div class="two"><div class="panel"><div class="fld"><label for="nm">ឈ្មោះ</label><input id="nm"></div><div class="fld"><label for="ct">លេខទូរស័ព្ទ ឬ Telegram (សម្រាប់ទំនាក់ទំនង)</label><input id="ct"></div><h2>វិធីទូទាត់</h2>'+
METHODS.map(function(m,i){return '<label class="pay"><input type="radio" name="pm" value="'+m[0]+'"'+(i==0?" checked":"")+'>'+m[1]+'</label>'}).join("")+'</div><div class="panel"><h2>សរុប</h2>'+
S.cart.map(function(id){var p=prod(id);return '<div class="line"><span class="grow">'+esc(p.name)+'</span>'+money(p.price)+'</div>'}).join("")+'<div class="price" style="margin:12px 0">'+money(total())+'</div><button id="ob" class="btn" style="width:100%" onclick="order()">បញ្ជាទិញ</button></div></div>'}
async function order(){var nm=$("nm").value.trim(),ct=$("ct").value.trim();if(!nm||!ct)return toast("សូមបំពេញឈ្មោះ និងទំនាក់ទំនង");
var m=document.querySelector("input[name=pm]:checked").value;$("ob").disabled=true;
var r=await db.rpc("create_order",{p_items:S.cart,p_name:nm,p_contact:ct,p_method:m});
if(r.error){$("ob").disabled=false;return fail(r.error)}
S.cart=[];saveCart();S.lastOrder=r.data;
if(m=="payway"){try{await payNow(r.data);return}catch(e){fail(e);return go("orders")}}
go("done")}
function done(){return '<h1>បានទទួលការបញ្ជាទិញ #'+esc(S.lastOrder)+'</h1><div class="panel"><p>'+esc(CONFIG.PAY_NOTE)+'</p><p class="sub">បន្ទាប់ពី Admin អនុម័តការទូទាត់ ប៊ូតុងទាញយកនឹងបើកក្នុង "ការទិញរបស់ខ្ញុំ"។</p><button class="btn" onclick="go(\'orders\')">មើលការទិញរបស់ខ្ញុំ</button></div>'}
