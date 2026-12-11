// Utilità condivise: risposte JSON, cookie, password, sessioni, archivio su R2.
const enc = new TextEncoder();

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });

export class HttpError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (s) => new Uint8Array(s.match(/../g).map((h) => parseInt(h, 16)));
export const randomHex = (n = 32) => hex(crypto.getRandomValues(new Uint8Array(n)));
export const sha256 = async (s) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

// PBKDF2-SHA256 (100 000 iterazioni: il massimo supportato dai Workers)
const ITER = 100000;
export async function hashPassword(password, saltHex = randomHex(16)) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: fromHex(saltHex), iterations: ITER }, key, 256);
  return { salt: saltHex, hash: hex(bits) };
}
export async function verifyPassword(password, user) {
  const { hash } = await hashPassword(password, user.salt);
  return timingSafeEqual(hash, user.hash);
}

// HMAC-SHA256 per la firma dei webhook Stripe
export async function hmacHex(secret, msg) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
}
export { timingSafeEqual };

// --- archivio JSON su R2 ---
export const store = (env) => ({
  async get(key) { const o = await env.DATA.get(key); return o ? o.json() : null; },
  async put(key, val) { await env.DATA.put(key, JSON.stringify(val), { httpMetadata: { contentType: "application/json" } }); },
  async text(key) { const o = await env.DATA.get(key); return o ? o.text() : null; },
  async putText(key, val) { await env.DATA.put(key, val); },
  async del(keys) { await env.DATA.delete(keys); },
  async list(prefix) {
    const out = []; let cursor;
    do { const r = await env.DATA.list({ prefix, cursor }); out.push(...r.objects.map((o) => o.key)); cursor = r.truncated ? r.cursor : undefined; } while (cursor);
    return out;
  },
});

// --- sessioni ---
export const COOKIE = "ipe_session";
const SESSION_DAYS = 30;

export function getCookie(request, name) {
  const m = (request.headers.get("cookie") || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? m[1] : null;
}
export const sessionCookie = (token, maxAge = SESSION_DAYS * 86400) =>
  `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

export async function createSession(env, uid) {
  const token = randomHex(32);
  await store(env).put(`sessions/${await sha256(token)}.json`, { uid, exp: Date.now() + SESSION_DAYS * 86400000 });
  return token;
}
export async function currentUser(env, request) {
  const token = getCookie(request, COOKIE);
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const s = store(env);
  const key = `sessions/${await sha256(token)}.json`;
  const sess = await s.get(key);
  if (!sess) return null;
  if (sess.exp < Date.now()) { await s.del(key); return null; }
  return s.get(`users/${sess.uid}.json`);
}
export async function destroySession(env, request) {
  const token = getCookie(request, COOKIE);
  if (token && /^[0-9a-f]{64}$/.test(token)) await store(env).del(`sessions/${await sha256(token)}.json`);
}

export const isAdmin = (env, user) =>
  !!user && (env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean).includes(user.email);

export const publicUser = (env, u) => u && ({ id: u.id, email: u.email, name: u.name, address: u.address || null, created: u.created, admin: isAdmin(env, u) });
