/**
 * Site-wide configuration. Anything left empty is simply not rendered,
 * so the site never shows dead links or invented contact details.
 * Fill these in with the real values from Cambridge Middle East.
 */
export const siteConfig = {
  /** From the Figma footer/contact frames — confirmed by the client. */
  phone: "+974 7750 0232",
  /** confirmed by the client. */
  whatsapp: "https://wa.me/97477500232",
  /** confirmed by the client. */
  email: "info@cme-qatar.com",
  facebook: "", // full URL
  youtube: "", // full URL
  /** Exact office location on Google Maps (opens the Maps app on phones). */
  mapsUrl: "https://maps.app.goo.gl/nL3Kcp6zHGFBoGbv9",
  /** Public address of the live site, e.g. "https://www.example.com". Needed for canonical, hreflang and social-preview image links. */
  siteUrl: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "").replace(/\/$/, ""),
  /** POST endpoint that receives the consultation form as JSON (e.g. Formspree, your own API). */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? "",
  /** Show small "draft content" badges on pages whose text could not be read from Figma. */
  showDraftNotices: true,
};
