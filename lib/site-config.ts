export const SITE_CONFIG = {
  brand: "MJ VIP Barber",
  location: "Casablanca, Morocco",
  year: 2026,
  instagram: {
    handle: "@mj_vip_barber",
    url: "https://www.instagram.com/mj_vip_barber/",
  },
  /** International digits only (no + or spaces). */
  phone: "212610513410",
  /** Human-readable display for UI. */
  phoneDisplay: "+212 61051-3410",
  whatsappMessage: "Hello MJ, I'd like to reserve an appointment.",
} as const;

export type SiteConfig = typeof SITE_CONFIG;
