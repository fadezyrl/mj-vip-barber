export const SITE_IMAGES = {
  hero: {
    src: "/assets/hero.jpg",
    alt: {
      EN: "MJ cutting hair in the shop",
      UR: "ایم جے شاپ میں بال کاٹتے ہوئے",
    },
  },
  about: {
    src: "/assets/about.jpg",
    alt: {
      EN: "MJ with a client after a cut",
      UR: "ایم جے کٹ کے بعد کلائنٹ کے ساتھ",
    },
  },
  aboutDetail: {
    src: "/assets/about-detail.jpg",
    alt: {
      EN: "MJ in the barbershop",
      UR: "ایم جے باربر شاپ میں",
    },
  },
  vip: {
    src: "/assets/vip.jpg",
    alt: {
      EN: "VIP styling session in the chair",
      UR: "کرسی میں وی آئی پی اسٹائلنگ سیشن",
    },
  },
  gallery: [
    {
      src: "/assets/gallery-1.jpg",
      alt: {
        EN: "Fresh mid fade with textured curls",
        UR: "ٹیکسچرڈ کرلز کے ساتھ تازہ مڈ فیڈ",
      },
    },
    {
      src: "/assets/gallery-2.jpg",
      alt: {
        EN: "Slicked-back fade and groomed beard",
        UR: "سلیکڈ بیک فیڈ اور داڑھی",
      },
    },
    {
      src: "/assets/gallery-3.jpg",
      alt: {
        EN: "Side-part fade finishing spray",
        UR: "سائیڈ پارٹ فیڈ کی فنشنگ",
      },
    },
    {
      src: "/assets/gallery-4.jpg",
      alt: {
        EN: "Client in the chair with styled waves",
        UR: "کرسی میں لہردار بالوں والا کلائنٹ",
      },
    },
    {
      src: "/assets/gallery-5.jpg",
      alt: {
        EN: "Youth fade with styled top",
        UR: "نوجوانوں کا فیڈ اسٹائل",
      },
    },
    {
      src: "/assets/gallery-6.jpg",
      alt: {
        EN: "Sharp skin fade line-up profile",
        UR: "شارپ اسکین فیڈ پروفائل",
      },
    },
    {
      src: "/assets/gallery-7.jpg",
      alt: {
        EN: "Client celebrating a fresh cut",
        UR: "تازہ کٹ پر کلائنٹ کی خوشی",
      },
    },
    {
      src: "/assets/team.jpg",
      alt: {
        EN: "MJ VIP Barber team in the shop",
        UR: "ایم جے وی آئی پی باربر ٹیم",
      },
    },
    {
      src: "/assets/group.jpg",
      alt: {
        EN: "Friends gathered after grooming",
        UR: "گرومنگ کے بعد دوستوں کا گروپ",
      },
    },
    {
      src: "/assets/mj-client.jpg",
      alt: {
        EN: "MJ with a happy client",
        UR: "ایم جے خوش کلائنٹ کے ساتھ",
      },
      objectPosition: "center top",
    },
  ],
} as const;

export type SiteImages = typeof SITE_IMAGES;
