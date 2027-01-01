import { checkPassword, makeToken, json } from "../lib/auth.mjs";

export default async req => {
  if (!Netlify.env.get("ADMIN_PASSWORD")) return json({ error: "not_configured" }, 503);
  let body = {};
  try { body = await req.json(); } catch {}
  if (!checkPassword(body.password)) {
    await new Promise(r => setTimeout(r, 800));
    return json({ error: "wrong_password" }, 401);
  }
  return json({ token: makeToken(12) });
};

export const config = {
  path: "/api/login",
  method: ["POST"],
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
