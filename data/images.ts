export const SITE_IMAGES = {
  hero: {
    src: "/assets/hero-mj.jpg",
    alt: {
      EN: "MJ with a client in the barbershop",
      UR: "ایم جے باربر شاپ میں کلائنٹ کے ساتھ",
    },
    objectPosition: "62% 28%",
  },
  about: {
    src: "/assets/about.jpg",
    alt: {
      EN: "MJ with a client after a cut",
      UR: "ایم جے کٹ کے بعد کلائنٹ کے ساتھ",
    },
  },
  aboutDetail: {
    src: "/assets/mj-identity.jpg",
    alt: {
      EN: "MJ in the studio mirror, wearing his MJ BARBER shirt",
      UR: "ایم جے اسٹوڈیو آئینے میں، ایم جے باربر شرٹ پہنے ہوئے",
    },
    objectPosition: "50% 46%",
  },
  vip: {
    src: "/assets/vip.jpg",
    alt: {
      EN: "MJ finishing a cut in the chair",
      UR: "ایم جے کرسی میں کٹ مکمل کرتے ہوئے",
    },
  },
  workplace: {
    work: {
      src: "/assets/fidni-work.jpg",
      alt: {
        EN: "MJ cutting a client's hair at FIDNI CULTURE",
        UR: "ایم جے فیڈنی کلچر میں کلائنٹ کے بال کاٹتے ہوئے",
      },
      objectPosition: "62% 42%",
    },
    interior: {
      src: "/assets/fidni-interior.jpg",
      alt: {
        EN: "The FIDNI CULTURE studio in Casablanca",
        UR: "دار البیضاء میں فیڈنی کلچر اسٹوڈیو",
      },
    },
    video: {
      src: "/assets/fidni-cut.mp4",
      poster: "/assets/fidni-work.jpg",
      alt: {
        EN: "MJ cutting hair at FIDNI CULTURE",
        UR: "ایم جے فیڈنی کلچر میں بال کاٹتے ہوئے",
      },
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
        EN: "Client in the chair with styled hair",
        UR: "کرسی میں اسٹائل کیے گئے بالوں والا کلائنٹ",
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
        EN: "MJ with a client after a fresh cut",
        UR: "تازہ کٹ کے بعد ایم جے کلائنٹ کے ساتھ",
      },
    },
  ],
} as const;

export type SiteImages = typeof SITE_IMAGES;
