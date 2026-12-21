import { SITE_CONFIG } from "@/lib/site-config";

export const getWhatsAppHref = (): string | null => {
  if (!SITE_CONFIG.phone) {
    return null;
  }

  const text = encodeURIComponent(SITE_CONFIG.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.phone}?text=${text}`;
};

export const getTelHref = (): string | null => {
  if (!SITE_CONFIG.phone) {
    return null;
  }

  return `tel:+${SITE_CONFIG.phone}`;
};

export const getDisplayPhone = (): string | null => {
  if (!SITE_CONFIG.phone) {
    return null;
  }

  return SITE_CONFIG.phoneDisplay;
};
