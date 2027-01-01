import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";
import { isAuthed, json } from "../lib/auth.mjs";

const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export default async req => {
  if (!isAuthed(req)) return json({ error: "unauthorized" }, 401);
  const type = (req.headers.get("content-type") || "").split(";")[0];
  if (!TYPES[type]) return json({ error: "bad_type" }, 415);
  const buf = await req.arrayBuffer();
  if (buf.byteLength > 3_000_000) return json({ error: "too_large" }, 413);
  const key = randomUUID() + "." + TYPES[type];
  await getStore("cafe-images").set(key, buf, { metadata: { type } });
  return json({ url: "/img/" + key });
};

export const config = { path: "/api/upload", method: ["POST"] };
