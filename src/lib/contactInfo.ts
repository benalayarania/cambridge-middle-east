/** Confirmed company contact details. Shared by the website and the AI assistant's server, so they can never disagree. */
export const contactInfo = {
  phone: "+974 7750 0252",
  /** Telephone numbers per language, as in the client's "Home Page Content" document (22 Dec 2026):
   *  English = the document's black footer, Arabic = its red footer. Used by the footer, the Contact page and the chat assistant. */
  footerPhones: {
    en: ["+974 7750 0252", "+974 7750 0212"],
    ar: ["+974 7750 0212", "+974 7750 0232", "+974 7750 0252", "+974 7750 0373"],
  },
  /** "Become our partner" contact on the Partners & Accreditations page (provided by the client, 22 Dec 2026). */
  partnership: { email: "benchaouchsouhir@cme-qatar.com", phone: "+974 7750 0232" },
  whatsapp: "https://wa.me/97477500252",
  email: "info@cme-qatar.com",
  mapsUrl: "https://maps.app.goo.gl/nL3Kcp6zHGFBoGbv9",
  /** Official social media and community links (provided by the client, 21 Dec 2026). */
  social: {
    whatsappCommunity: "https://chat.whatsapp.com/IyWOh8xGl5H5BE6wlDFLnO",
    facebook: "https://www.facebook.com/profile.php?id=61594639690291",
    instagram: "https://www.instagram.com/cambridge.middle.east/",
    tiktok: "https://www.tiktok.com/@cmetcqa1?lang=en",
    linkedin: "https://www.linkedin.com/company/cambridge-middle-east/",
  },
} as const;
