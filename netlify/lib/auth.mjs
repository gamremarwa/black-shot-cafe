import { createHmac, timingSafeEqual } from "node:crypto";

const secret = () => Netlify.env.get("ADMIN_PASSWORD") || "";
const sign = data => createHmac("sha256", "bs-admin:" + secret()).update(data).digest("base64url");

export const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });

export function checkPassword(pw) {
  const s = secret();
  if (!s || typeof pw !== "string") return false;
  const a = Buffer.from(sign("pw:" + pw)), b = Buffer.from(sign("pw:" + s));
  return a.length === b.length && timingSafeEqual(a, b);
}

export function makeToken(hours = 12) {
  const exp = String(Date.now() + hours * 3600_000);
  return exp + "." + sign("tok:" + exp);
}

export function isAuthed(req) {
  if (!secret()) return false;
  const h = req.headers.get("authorization") || "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  const [exp, sig] = tok.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign("tok:" + exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
