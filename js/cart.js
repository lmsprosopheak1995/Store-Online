// កន្ត្រក (មានជម្រើសសេវា Admin ធ្វើ CV ឱ្យ)
function toggleSvc(id,on){S.service=S.service.filter(function(x){return x!=id});if(on)S.service.push(id);saveCart();render()}
function cart(){S.cart=S.cart.filter(function(id){var p=prod(id);return p&&(!isFree(p)||svcOn(id))});
if(!S.cart.length)return '<h1>កន្ត្រក</h1><div class="empty">កន្ត្រកទទេ។<br><button class="btn" style="margin-top:12px" onclick="go(\'shop\')">មើលផលិតផល</button></div>';
return '<h1>កន្ត្រក</h1><div class="two"><div class="panel">'+S.cart.map(function(id){var p=prod(id),on=svcOn(id),free=isFree(p);
return '<div class="line"><span style="font-size:28px">'+esc(p.icon)+'</span><span class="grow">'+esc(p.name)+' '+tierTag(p)+
(free?'<br><span class="cat">សេវា Admin ធ្វើ CV ឱ្យ (ផលិតផលនេះ Free គិតតែថ្លៃសេវា)</span>':(p.service_price!=null?'<br><label class="svc"><input type="checkbox" '+(on?"checked":"")+' onchange="toggleSvc('+id+',this.checked)"> ឱ្យ Admin ធ្វើ CV ឱ្យ (+'+money(p.service_price)+')</label>':""))+'</span><b>'+money(Number(p.price)+(on?Number(p.service_price):0))+'</b><button class="btn ghost sm" onclick="rm('+id+')">ដកចេញ</button></div>'}).join("")+'</div>'+
'<div class="panel"><h2>សរុប</h2><div class="price" style="margin-bottom:12px">'+money(total())+'</div><button class="btn" style="width:100%" onclick="go(\''+(S.user?"checkout":"login")+'\')">'+(S.user?"បន្តទៅការទូទាត់":"ចូលគណនីដើម្បីបន្ត")+'</button></div></div>'}
