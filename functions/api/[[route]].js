// API dello shop: catalogo, account, ordini, checkout Stripe, amministrazione.
import { PRODUCTS, CATEGORIES, SHIPPING } from "../../src/catalog.js";
import {
  json, HttpError, store, sha256, randomHex, hashPassword, verifyPassword, hmacHex, timingSafeEqual,
  createSession, currentUser, destroySession, sessionCookie, isAdmin, publicUser,
} from "../../src/lib.js";

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const LANGS = { it: "it", en: "en", pt: "pt-BR" };
const STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"];

const str = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

async function body(request) {
  if (!(request.headers.get("content-type") || "").includes("application/json")) throw new HttpError(415, "json_required");
  try { return await request.json(); } catch { throw new HttpError(400, "bad_json"); }
}
async function requireUser(env, request) {
  const u = await currentUser(env, request);
  if (!u) throw new HttpError(401, "login_required");
  return u;
}

function cleanAddress(a = {}) {
  const addr = { name: str(a.name, 80), street: str(a.street, 120), zip: str(a.zip, 12), city: str(a.city, 60), country: str(a.country, 40), phone: str(a.phone, 30) };
  return addr;
}
const addressComplete = (a) => a && a.name && a.street && a.zip && a.city && a.country;

function priceCart(items) {
  if (!Array.isArray(items) || !items.length) throw new HttpError(400, "cart_empty");
  const lines = [];
  for (const it of items.slice(0, 50)) {
    const p = PRODUCTS.find((x) => x.id === it?.id);
    const qty = Math.floor(Number(it?.qty));
    if (!p || !(qty >= 1 && qty <= 20)) throw new HttpError(400, "cart_invalid");
    const prev = lines.find((l) => l.id === p.id);
    if (prev) prev.qty = Math.min(20, prev.qty + qty); else lines.push({ id: p.id, name: p.name, price: p.price, qty });
  }
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal >= SHIPPING.freeFrom ? 0 : SHIPPING.price;
  return { lines, subtotal, shipping, total: subtotal + shipping };
}

async function stripe(env, method, path, params) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, ...(params ? { "content-type": "application/x-www-form-urlencoded" } : {}) },
    body: params ? new URLSearchParams(params) : undefined,
  });
  const data = await res.json();
  if (!res.ok) { console.log("stripe error", res.status, data?.error?.message); throw new HttpError(502, "payment_provider_error"); }
  return data;
}

async function markPaid(env, orderId, session) {
  const s = store(env);
  const order = await s.get(`orders/${orderId}.json`);
  if (!order) return null;
  if (order.status === "pending" && session.payment_status === "paid" && session.amount_total === order.total) {
    order.status = "paid";
    order.paidAt = new Date().toISOString();
    order.payment = { provider: "stripe", session: session.id, intent: session.payment_intent || null };
    await s.put(`orders/${orderId}.json`, order);
  }
  return order;
}

const routes = {
  "GET /products": async () => json({ products: PRODUCTS, categories: CATEGORIES, shipping: SHIPPING }),

  "GET /config": async ({ env }) => json({ payments: !!env.STRIPE_SECRET_KEY, testMode: !env.STRIPE_SECRET_KEY || env.STRIPE_SECRET_KEY.startsWith("sk_test_") }),

  "GET /me": async ({ env, request }) => json({ user: publicUser(env, await currentUser(env, request)) }),

  "POST /register": async ({ env, request }) => {
    const b = await body(request);
    const email = str(b.email, 254).toLowerCase(), name = str(b.name, 80), password = typeof b.password === "string" ? b.password : "";
    if (!EMAIL_RE.test(email)) throw new HttpError(400, "email_invalid");
    if (!name) throw new HttpError(400, "name_required");
    if (password.length < 8 || password.length > 200) throw new HttpError(400, "password_short");
    const s = store(env), ekey = `emails/${await sha256(email)}`;
    if (await s.text(ekey)) throw new HttpError(409, "email_taken");
    const id = randomHex(12);
    const user = { id, email, name, ...(await hashPassword(password)), created: new Date().toISOString(), address: null };
    await s.put(`users/${id}.json`, user);
    await s.putText(ekey, id);
    const token = await createSession(env, id);
    return json({ user: publicUser(env, user) }, 201, { "set-cookie": sessionCookie(token) });
  },

  "POST /login": async ({ env, request }) => {
    const b = await body(request);
    const email = str(b.email, 254).toLowerCase(), password = typeof b.password === "string" ? b.password : "";
    const s = store(env);
    const id = await s.text(`emails/${await sha256(email)}`);
    const user = id && (await s.get(`users/${id}.json`));
    // stesso costo di calcolo anche quando l'utente non esiste
    const ok = user ? await verifyPassword(password, user) : (await hashPassword(password), false);
    if (!ok) throw new HttpError(401, "login_failed");
    const token = await createSession(env, user.id);
    return json({ user: publicUser(env, user) }, 200, { "set-cookie": sessionCookie(token) });
  },

  "POST /logout": async ({ env, request }) => {
    await destroySession(env, request);
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  },

  "PUT /me": async ({ env, request }) => {
    const user = await requireUser(env, request), b = await body(request);
    const name = str(b.name, 80);
    if (name) user.name = name;
    if (b.address) user.address = cleanAddress(b.address);
    await store(env).put(`users/${user.id}.json`, user);
    return json({ user: publicUser(env, user) });
  },

  "POST /me/password": async ({ env, request }) => {
    const user = await requireUser(env, request), b = await body(request);
    if (!(await verifyPassword(String(b.current || ""), user))) throw new HttpError(401, "password_wrong");
    const np = typeof b.password === "string" ? b.password : "";
    if (np.length < 8 || np.length > 200) throw new HttpError(400, "password_short");
    Object.assign(user, await hashPassword(np));
    await store(env).put(`users/${user.id}.json`, user);
    return json({ ok: true });
  },

  "DELETE /me": async ({ env, request }) => {
    const user = await requireUser(env, request), b = await body(request);
    if (!(await verifyPassword(String(b.password || ""), user))) throw new HttpError(401, "password_wrong");
    const s = store(env);
    await s.del([`users/${user.id}.json`, `emails/${await sha256(user.email)}`]);
    await destroySession(env, request);
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  },

  "GET /orders": async ({ env, request }) => {
    const user = await requireUser(env, request), s = store(env);
    const keys = await s.list(`user-orders/${user.id}/`);
    const orders = (await Promise.all(keys.map((k) => s.get(`orders/${k.split("/").pop()}.json`)))).filter(Boolean);
    orders.sort((a, b) => b.created.localeCompare(a.created));
    return json({ orders });
  },

  "POST /checkout": async ({ env, request }) => {
    const user = await requireUser(env, request), b = await body(request);
    if (!env.STRIPE_SECRET_KEY) throw new HttpError(503, "payments_not_configured");
    const cart = priceCart(b.items);
    const address = cleanAddress(b.address);
    if (!addressComplete(address)) throw new HttpError(400, "address_incomplete");
    const lang = LANGS[b.lang] ? b.lang : "it";
    const s = store(env);
    if (b.saveAddress) { user.address = address; await s.put(`users/${user.id}.json`, user); }

    const id = `IPE-${Date.now().toString(36).toUpperCase()}-${randomHex(2).toUpperCase()}`;
    const order = { id, uid: user.id, email: user.email, status: "pending", created: new Date().toISOString(), lang, address, ...cart, currency: "eur" };
    const origin = new URL(request.url).origin;
    const p = {
      mode: "payment", locale: LANGS[lang], customer_email: user.email, client_reference_id: id, "metadata[order_id]": id,
      success_url: `${origin}/?session_id={CHECKOUT_SESSION_ID}#/grazie`, cancel_url: `${origin}/#/carrello`,
    };
    cart.lines.forEach((l, i) => {
      p[`line_items[${i}][quantity]`] = l.qty;
      p[`line_items[${i}][price_data][currency]`] = "eur";
      p[`line_items[${i}][price_data][unit_amount]`] = l.price;
      p[`line_items[${i}][price_data][product_data][name]`] = l.name[lang];
    });
    if (cart.shipping) {
      const i = cart.lines.length;
      p[`line_items[${i}][quantity]`] = 1;
      p[`line_items[${i}][price_data][currency]`] = "eur";
      p[`line_items[${i}][price_data][unit_amount]`] = cart.shipping;
      p[`line_items[${i}][price_data][product_data][name]`] = { it: "Spedizione", en: "Shipping", pt: "Frete" }[lang];
    }
    const session = await stripe(env, "POST", "checkout/sessions", p);
    order.payment = { provider: "stripe", session: session.id };
    await s.put(`orders/${id}.json`, order);
    await s.putText(`user-orders/${user.id}/${id}`, "");
    return json({ url: session.url, order: id });
  },

  "GET /checkout/confirm": async ({ env, request, url }) => {
    const user = await requireUser(env, request);
    const sid = url.searchParams.get("session_id") || "";
    if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(sid) || !env.STRIPE_SECRET_KEY) throw new HttpError(400, "session_invalid");
    const session = await stripe(env, "GET", `checkout/sessions/${sid}`);
    const order = await markPaid(env, session.client_reference_id, session);
    if (!order || order.uid !== user.id) throw new HttpError(404, "order_not_found");
    return json({ order });
  },

  "POST /stripe/webhook": async ({ env, request }) => {
    if (!env.STRIPE_WEBHOOK_SECRET) throw new HttpError(404, "not_found");
    const raw = await request.text();
    const sig = request.headers.get("stripe-signature") || "";
    const t = (sig.match(/t=(\d+)/) || [])[1];
    const v1s = [...sig.matchAll(/v1=([0-9a-f]+)/g)].map((m) => m[1]);
    const expected = t && (await hmacHex(env.STRIPE_WEBHOOK_SECRET, `${t}.${raw}`));
    if (!t || Math.abs(Date.now() / 1000 - Number(t)) > 300 || !v1s.some((v) => timingSafeEqual(v, expected))) throw new HttpError(400, "bad_signature");
    const ev = JSON.parse(raw);
    if (ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") {
      const sess = ev.data.object;
      await markPaid(env, sess.client_reference_id || sess.metadata?.order_id, sess);
    }
    return json({ received: true });
  },

  // --- amministrazione (email in ADMIN_EMAILS) ---
  "GET /admin/overview": async ({ env, request }) => {
    const user = await requireUser(env, request);
    if (!isAdmin(env, user)) throw new HttpError(403, "forbidden");
    const s = store(env);
    const [uk, ok] = await Promise.all([s.list("users/"), s.list("orders/")]);
    const users = (await Promise.all(uk.map((k) => s.get(k)))).filter(Boolean).map((u) => publicUser(env, u));
    const orders = (await Promise.all(ok.map((k) => s.get(k)))).filter(Boolean);
    users.sort((a, b) => b.created.localeCompare(a.created));
    orders.sort((a, b) => b.created.localeCompare(a.created));
    return json({ users, orders });
  },
};

// PUT /admin/orders/:id  { status }
async function adminOrder({ env, request }, id) {
  const user = await requireUser(env, request);
  if (!isAdmin(env, user)) throw new HttpError(403, "forbidden");
  const b = await body(request);
  if (!STATUSES.includes(b.status)) throw new HttpError(400, "status_invalid");
  const s = store(env), key = `orders/${id}.json`;
  const order = await s.get(key);
  if (!order) throw new HttpError(404, "order_not_found");
  order.status = b.status;
  order.updated = new Date().toISOString();
  await s.put(key, order);
  return json({ order });
}

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api/, "") || "/";
  try {
    const h = routes[`${request.method} ${path}`];
    if (h) return await h({ ...context, url });
    const m = path.match(/^\/admin\/orders\/(IPE-[A-Z0-9-]{4,40})$/);
    if (m && request.method === "PUT") return await adminOrder(context, m[1]);
    throw new HttpError(404, "not_found");
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.code }, e.status);
    console.log("errore", e?.stack || e);
    return json({ error: "server_error" }, 500);
  }
}
