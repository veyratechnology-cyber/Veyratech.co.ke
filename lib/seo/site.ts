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

/**
 * Social / business profiles that are verified to belong to VeyraTech (Nairobi, Kenya).
 * Used for the footer icons and the Organization `sameAs` that tells Google which profiles are ours.
 * Only add URLs the company controls: other "Veyra" companies exist (veyratech.in, facebook.com/veyratech
 * is "Veyra Technologies, Inc."), and pointing at their profiles merges us with them in search.
 */
export const SOCIAL_PROFILES: { platform: "linkedin" | "x" | "facebook" | "instagram" | "google"; url: string }[] = [];
