// API៖ ទាញទិន្នន័យពី Supabase (products, orders, user)
async function loadProducts(){var r=await db.from("products").select("*").eq("active",true).order("id");if(r.error)return fail(r.error);S.products=r.data}
async function loadOrders(){var r=await db.from("orders").select("*,order_items(price,products(name,icon,file_path))").eq("user_id",S.user.id).order("created_at",{ascending:false});if(r.error)return fail(r.error);S.orders=r.data}
async function loadAdmin(){var r=await db.from("orders").select("*,order_items(products(name))").order("created_at",{ascending:false});if(r.error)return fail(r.error);S.adminOrders=r.data}
async function refreshUser(){var u=(await db.auth.getUser()).data.user;S.user=u;S.admin=false;
if(u){var p=await db.from("profiles").select("is_admin").eq("id",u.id).maybeSingle();S.admin=!!(p.data&&p.data.is_admin)}}
