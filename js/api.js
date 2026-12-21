// API៖ ទាញទិន្នន័យពី Supabase (products, orders, user)
async function loadProducts(){var r=await db.from("products").select("*").eq("active",true).order("id");if(r.error)return fail(r.error);S.products=r.data}
async function loadOrders(){var r=await db.from("orders").select("*,order_items(id,price,service,delivered_path,products(name,icon,file_path,has_builder,price,grants_premium,unlocks_template))").eq("user_id",S.user.id).order("created_at",{ascending:false});if(r.error)return fail(r.error);S.orders=r.data}
async function loadAdmin(){var r=await db.from("orders").select("*,order_items(id,service,delivered_path,products(name))").order("created_at",{ascending:false});if(r.error)return fail(r.error);S.adminOrders=r.data}
async function refreshUser(){var u=(await db.auth.getUser()).data.user;S.user=u;S.admin=false;
if(u){var p=await db.from("profiles").select("is_admin").eq("id",u.id).maybeSingle();S.admin=!!(p.data&&p.data.is_admin)}
await loadPremium()}
// Premium Pass៖ សួរ Server (has_premium) ថាអ្នកប្រើបានទិញរួចឬនៅ
// ម៉ូដែល Premium ដែលអ្នកប្រើបានបើក៖ "*" = Premium Pass (ទាំងអស់) ឬ id ម៉ូដែលនីមួយៗ
async function loadPremium(){S.premium=false;S.unlocked=[];if(!S.user)return;var r=await db.rpc("my_templates");if(r.error||!Array.isArray(r.data))return;S.unlocked=r.data;S.premium=r.data.indexOf("*")>=0}
