import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

const tags = new Set(["provider", "practice-area", "legal-guide"]);

function authorised(header: string | null) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || !header) return false;
  const given = Buffer.from(header);
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Target of the Strapi webhook, which sends `Authorization: Bearer <secret>`. */
export async function POST(request: Request) {
  if (!authorised(request.headers.get("authorization"))) {
    return new Response(null, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as {
    model?: string;
  } | null;
  if (!body?.model || !tags.has(body.model)) {
    return new Response(null, { status: 204 });
  }
  revalidateTag(body.model, { expire: 0 });
  return Response.json({ revalidated: body.model });
}
