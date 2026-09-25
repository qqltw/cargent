import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

// Вебхук Sanity: после публикации в админке сразу обновляет кэш нужного блока.
// В Sanity: API → Webhooks → URL https://<домен>/api/revalidate, секрет = SANITY_REVALIDATE_SECRET,
// Projection: {_type}
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret);
  if (!isValidSignature) return Response.json({ ok: false, error: "invalid_signature" }, { status: 401 });
  if (!body?._type) return Response.json({ ok: false, error: "no_type" }, { status: 400 });

  revalidateTag(body._type, { expire: 0 });
  return Response.json({ ok: true, revalidated: body._type });
}
