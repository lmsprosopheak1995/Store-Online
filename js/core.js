// Core៖ State (S), Supabase client (db) និង Helper ទូទៅ
var S={products:[],cart:[],orders:[],adminOrders:[],view:"shop",q:"",cat:"ទាំងអស់",user:null,admin:false,busy:false};
var db=null;
try{S.cart=JSON.parse(localStorage.getItem("cart2")||"[]")}catch(e){}
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function money(n){return "$"+Number(n).toFixed(2)}
function toast(t){var e=$("toast");e.textContent=t;e.className="show";clearTimeout(toast.t);toast.t=setTimeout(function(){e.className=""},2600)}
function saveCart(){try{localStorage.setItem("cart2",JSON.stringify(S.cart))}catch(e){}}
function prod(id){return S.products.filter(function(p){return p.id==id})[0]}
function total(){return S.cart.reduce(function(a,id){var p=prod(id);return a+(p?Number(p.price):0)},0)}
function fail(e){toast("មានបញ្ហា៖ "+(e&&e.message?e.message:e))}
