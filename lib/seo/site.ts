/**
 * The one canonical origin for SEO: canonical tags, sitemap, robots, Open Graph and JSON-LD.
 *
 * Must match the domain the host actually serves. Vercel redirects veyratech.co.ke -> www.veyratech.co.ke,
 * so the canonical origin is the www host. If the primary domain is ever switched in Vercel, change it here
 * (and only here). Deliberately not read from NEXT_PUBLIC_APP_URL, which other code (M-Pesa callbacks,
 * email links) uses for different purposes.
 */
export const SITE_URL = "https://www.veyratech.co.ke";

export const absoluteUrl = (path = "/") => (path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);
