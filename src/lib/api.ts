import "server-only";
import { headers } from "next/headers";

/**
 * Calls to Strapi on behalf of a visitor. Nothing here is cached or logged:
 * requests and responses contain personal data.
 */
export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; fields: string[] };

async function visitorHeaders(): Promise<Record<string, string>> {
  const secret = process.env.WEB_PROXY_SECRET;
  const incoming = await headers();
  // Set by the hosting platform; used by Strapi to rate limit per visitor.
  const ip =
    incoming.get("x-forwarded-for")?.split(",")[0].trim() ||
    incoming.get("x-real-ip");
  return secret && ip
    ? { "x-ubuntuaid-client-ip": ip, "x-ubuntuaid-proxy-secret": secret }
    : {};
}

export async function callStrapi<T>(
  path: string,
  { body, token }: { body?: unknown; token?: string } = {},
): Promise<ApiResult<T>> {
  const base = process.env.STRAPI_URL;
  if (!base) return { ok: false, status: 0, fields: [] };
  const visitor = await visitorHeaders();
  try {
    const response = await fetch(`${base}/api/${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: {
        ...visitor,
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const json = await response.json().catch(() => null);
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        fields: json?.error?.fields ?? [],
      };
    }
    return { ok: true, data: json as T };
  } catch {
    return { ok: false, status: 0, fields: [] };
  }
}
