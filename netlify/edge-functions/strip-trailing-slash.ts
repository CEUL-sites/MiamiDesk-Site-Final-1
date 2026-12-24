/**
 * 301s /route/ to /route.
 *
 * Canonicals, the sitemap and internal links all use the address without the slash.
 * Netlify normalizes slashes before it reads _redirects, so the "/route/ /route 301!"
 * rules there never fire: both addresses answered 200 and Google listed both.
 * This runs before that step, and only on addresses that end in a slash.
 */
export default function stripTrailingSlash(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return undefined;
  const url = new URL(request.url);
  // Collapsing leading slashes keeps "//other.site/" from becoming a redirect off this site.
  const path = `/${url.pathname.replace(/^\/+|\/+$/g, "")}`;
  if (path === "/" || path.startsWith("/.netlify")) return undefined;
  url.pathname = path;
  return new Response(null, { status: 301, headers: { Location: url.toString() } });
}

export const config = { path: "/*/", excludedPath: ["/.netlify/*"] };
