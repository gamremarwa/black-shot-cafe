import { getStore } from "@netlify/blobs";

export default async (req, context) => {
  const key = context.params.key;
  if (!/^[0-9a-f-]{36}\.(jpg|png|webp)$/.test(key)) return new Response("Not found", { status: 404 });
  const entry = await getStore("cafe-images").getWithMetadata(key, { type: "arrayBuffer" });
  if (!entry) return new Response("Not found", { status: 404 });
  return new Response(entry.data, {
    headers: { "content-type": entry.metadata?.type || "image/jpeg", "cache-control": "public, max-age=31536000, immutable" },
  });
};

export const config = { path: "/img/:key", method: ["GET"] };
