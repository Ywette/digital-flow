import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n/dictionaries";
import { getSiteOrigin } from "@/lib/site-origin";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await getSiteOrigin();
  if (!origin) return [];

  return LOCALES.map((locale) => ({
    url: new URL(`/${locale}`, origin).href,
  }));
}
