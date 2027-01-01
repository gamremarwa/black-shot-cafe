import { getStore } from "@netlify/blobs";
import { isAuthed, json } from "../lib/auth.mjs";

const store = () => getStore({ name: "cafe", consistency: "strong" });

function validate(d) {
  if (!d || typeof d !== "object") return "bad_body";
  if (!d.settings || typeof d.settings !== "object") return "no_settings";
  if (!Array.isArray(d.categories) || !Array.isArray(d.items)) return "no_lists";
  if (d.items.length > 500 || d.categories.length > 50) return "too_many";
  for (const c of d.categories) if (!c || typeof c.id !== "string" || typeof c.name !== "string") return "bad_category";
  for (const i of d.items) {
    if (!i || typeof i.id !== "string" || typeof i.name !== "string" || typeof i.cat !== "string") return "bad_item";
    if (!Array.isArray(i.opts) || !i.opts.length) return "item_without_price";
    for (const o of i.opts) if (typeof o.price !== "number" || !(o.price >= 0)) return "bad_price";
  }
  return null;
}

export default async req => {
  if (req.method === "GET") {
    const data = await store().get("menu", { type: "json" });
    if (!data) return json({ empty: true }, 404);
    return json(data);
  }
  if (req.method === "PUT") {
    if (!isAuthed(req)) return json({ error: "unauthorized" }, 401);
    const text = await req.text();
    if (text.length > 1_000_000) return json({ error: "too_large" }, 413);
    let data;
    try { data = JSON.parse(text); } catch { return json({ error: "bad_json" }, 400); }
    const err = validate(data);
    if (err) return json({ error: err }, 400);
    data.updatedAt = new Date().toISOString();
    const s = store();
    const prev = await s.get("menu", { type: "text" });
    if (prev) await s.set("menu-backup", prev);
    await s.setJSON("menu", data);
    return json({ ok: true, updatedAt: data.updatedAt });
  }
  return json({ error: "method" }, 405);
};

export const config = { path: "/api/menu", method: ["GET", "PUT"] };
