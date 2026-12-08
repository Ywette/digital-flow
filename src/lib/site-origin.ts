import { headers } from "next/headers";

export async function getSiteOrigin(): Promise<URL | undefined> {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL);
  const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProductionHost) return new URL(`https://${vercelProductionHost}`);

  const request = await headers();
  const host = request.get("host");
  if (!host || !/^(?:[\w.-]+|\[[a-f\d:]+\])(?::\d+)?$/i.test(host)) return undefined;
  const forwarded = request.get("x-forwarded-proto")?.split(",")[0].trim();
  const protocol = forwarded === "https" || forwarded === "http"
    ? forwarded
    : process.env.NODE_ENV === "development" ? "http" : "https";
  const origin = `${protocol}://${host}`;
  return URL.canParse(origin) ? new URL(origin) : undefined;
}
