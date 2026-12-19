// ហាង៖ បញ្ជីផលិតផល ស្វែងរក តម្រង និងដាក់ក្នុងកន្ត្រក
function shop(){var cats=["ទាំងអស់"].concat(S.products.map(function(p){return p.category}).filter(function(c,i,a){return a.indexOf(c)==i}));
return '<h1>ផលិតផលឌីជីថល</h1><p class="sub">ទិញហើយទាញយកភ្លាម គ្មានការដឹកជញ្ជូន។</p><div class="tools"><input placeholder="ស្វែងរកផលិតផល..." value="'+esc(S.q)+'" oninput="S.q=this.value;list()">'+
cats.map(function(c){return '<button class="chip '+(S.cat==c?"on":"")+'" data-c="'+esc(c)+'" onclick="S.cat=this.dataset.c;render()">'+esc(c)+'</button>'}).join("")+'</div><div id="plist"></div>'}
function list(){var l=S.products.filter(function(p){return(S.cat=="ទាំងអស់"||p.category==S.cat)&&p.name.toLowerCase().indexOf(S.q.toLowerCase())>=0});
$("plist").innerHTML=!l.length?'<div class="empty">រកមិនឃើញផលិតផល។</div>':'<div class="grid">'+l.map(function(p){var inC=S.cart.indexOf(p.id)>=0;
return '<div class="card"><div class="cover" style="background:'+esc(p.color)+'">'+esc(p.icon)+'</div><div class="body"><div class="name">'+esc(p.name)+'</div><div class="cat">'+esc(p.category)+'</div><div class="row"><span class="price">'+money(p.price)+'</span>'+
(inC?'<button class="btn ghost sm" onclick="go(\'cart\')">មានក្នុងកន្ត្រក</button>':'<button class="btn sm" onclick="add('+p.id+')">ដាក់ក្នុងកន្ត្រក</button>')+'</div></div></div>'}).join("")+'</div>'}
function add(id){if(S.cart.indexOf(id)<0)S.cart.push(id);saveCart();toast("បានដាក់ក្នុងកន្ត្រក");nav();list()}
function rm(id){S.cart=S.cart.filter(function(x){return x!=id});saveCart();render()}
