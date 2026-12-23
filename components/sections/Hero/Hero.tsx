"use client";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { WhatsAppLink } from "@/components/WhatsAppLink/WhatsAppLink";
import { useLocale } from "@/context/LocaleContext";
import { SITE_IMAGES } from "@/data/images";

import styles from "@/components/sections/Hero/hero.module.css";

export const Hero = (): React.JSX.Element => {
  const { dictionary, locale } = useLocale();
  const { hero } = dictionary;

  return (
    <header className={styles.hero} id="top">
      <small className={styles.location}>{hero.location}</small>
      <div>
        <h1 className={styles.title}>
          <span>
            <i>{hero.line1}</i>
          </span>
          <span>
            <i>{hero.line2}</i>
          </span>
          <span>
            <i>{hero.line3}</i>
          </span>
        </h1>
        <p className={styles.tagline}>{hero.tagline}</p>
        <WhatsAppLink className={styles.btn} fallbackHref="#book">
          {hero.cta}
        </WhatsAppLink>
      </div>
      <PhotoSlot
        src={SITE_IMAGES.hero.src}
        alt={SITE_IMAGES.hero.alt[locale]}
        className={styles.photo}
        priority
        sizes="(max-width: 820px) 100vw, 45vw"
        objectPosition={SITE_IMAGES.hero.objectPosition}
      />
    </header>
  );
};
