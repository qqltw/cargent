import { createClient, type QueryParams } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" })
  : null;

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

// Данные из Sanity с кэшем: обновляются раз в минуту или сразу по вебхуку /api/revalidate.
// Если Sanity не настроен или недоступен — возвращаем null, и блок показывает встроенный контент.
export async function sanityFetch<T>(query: string, params: QueryParams = {}, tags: string[] = []): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 60, tags } });
  } catch (e) {
    console.error("[sanity] запрос не удался", e);
    return null;
  }
}

export function imageUrl(source: SanityImageSource) {
  return builder ? builder.image(source).auto("format").url() : "";
}
