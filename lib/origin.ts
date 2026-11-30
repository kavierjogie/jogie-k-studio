import { headers } from "next/headers";
import { site } from "@/site.config";

/** The configured site URL, or the address this request came in on. */
export async function getOrigin() {
  if (site.url) return site.url.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}
