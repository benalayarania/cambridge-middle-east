/** Confirmed company contact details. Shared by the website and the AI assistant's server, so they can never disagree. */
export const contactInfo = {
  phone: "+974 7750 0252",
  /** Telephone numbers, the same in English and Arabic (client's message, 22 Dec 2026, 13:20), laid out as the client wrote them:
   *  first line +974 7750 0212, second line +974 7750 0252 | +974 7750 0373. Used by the footer, the Contact page and the chat assistant. */
  phoneLines: [["+974 7750 0212"], ["+974 7750 0252", "+974 7750 0373"]],
  get footerPhones() {
    const all = this.phoneLines.flat();
    return { en: all, ar: all };
  },
  /** "Become our partner" contact on the Partners & Accreditations page (provided by the client, 22 Dec 2026; partners@ added 31 Dec 2026). */
  partnership: { emails: ["benchaouchsouhir@cme-qatar.com", "partners@cme-qatar.com"], phone: "+974 7750 0232" },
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
