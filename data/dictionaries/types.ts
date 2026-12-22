export type Locale = "EN" | "UR";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    logo: string;
    place: string;
    about: string;
    workplace: string;
    services: string;
    craft: string;
    reserve: string;
    ariaLabel: string;
  };
  hero: {
    location: string;
    line1: string;
    line2: string;
    line3: string;
    tagline: string;
    cta: string;
  };
  about: {
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    p1: string;
    p2: string;
  };
  workplace: {
    eyebrow: string;
    title: string;
    body: string;
    note: string;
    cta: string;
  };
  services: {
    title: string;
    note: string;
    items: Array<{
      name: string;
      description: string;
    }>;
  };
  gallery: {
    title: string;
  };
  vip: {
    title: string;
    body: string;
  };
  quote: {
    title: string;
    text: string;
    cite: string;
  };
  book: {
    title: string;
    whatsappLabel: string;
    whatsappCta: string;
    locationLabel: string;
    locationValue: string;
    phoneLabel: string;
    phonePlaceholder: string;
    hoursLabel: string;
    hoursValue: string;
    instagramLabel: string;
  };
  footer: {
    logo: string;
    place: string;
    about: string;
    workplace: string;
    services: string;
    craft: string;
    instagram: string;
    whatsapp: string;
    copyright: string;
  };
  sticky: {
    cta: string;
  };
};
