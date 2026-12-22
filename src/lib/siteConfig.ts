import { contactInfo } from "./contactInfo";

/**
 * Site-wide configuration. Anything left empty is simply not rendered,
 * so the site never shows dead links or invented contact details.
 * Fill these in with the real values from Cambridge Middle East.
 */
export const siteConfig = {
  /** From the Figma footer/contact frames — confirmed by the client. */
  phone: contactInfo.phone,
  /** Telephone numbers shown in the footer, per language. */
  footerPhones: contactInfo.footerPhones as { en: readonly string[]; ar: readonly string[] },
  /** The same numbers, one array per displayed line. */
  phoneLines: contactInfo.phoneLines as readonly (readonly string[])[],
  /** Contact for organisations that want to become partners. */
  partnerEmail: contactInfo.partnership.email,
  partnerPhone: contactInfo.partnership.phone,
  /** confirmed by the client. */
  whatsapp: contactInfo.whatsapp,
  /** confirmed by the client. */
  email: contactInfo.email,
  /** Official social links (see contactInfo.social). */
  whatsappCommunity: contactInfo.social.whatsappCommunity,
  facebook: contactInfo.social.facebook,
  instagram: contactInfo.social.instagram,
  tiktok: contactInfo.social.tiktok,
  linkedin: contactInfo.social.linkedin,
  /** Exact office location on Google Maps (opens the Maps app on phones). */
  mapsUrl: contactInfo.mapsUrl,
  /** Public address of the live site, e.g. "https://www.example.com". Needed for canonical, hreflang and social-preview image links. */
  siteUrl: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "").replace(/\/$/, ""),
  /** POST endpoint that receives the consultation form as JSON (e.g. Formspree, your own API). */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? "",
  /** Show small "draft content" badges on pages whose text could not be read from Figma. */
  showDraftNotices: true,
};
