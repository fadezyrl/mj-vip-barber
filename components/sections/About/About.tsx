"use client";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { SITE_IMAGES } from "@/data/images";

import styles from "@/components/sections/About/about.module.css";

export const About = (): React.JSX.Element => {
  const { dictionary, locale } = useLocale();
  const { about } = dictionary;

  return (
    <section className={styles.about} id="about">
      <PhotoSlot
        src={SITE_IMAGES.about.src}
        alt={SITE_IMAGES.about.alt[locale]}
        variant="light"
        className={styles.big}
        sizes="(max-width: 820px) 84vw, 40vw"
      />
      <h2 className={styles.title}>
        {about.titleLine1}
        <br />
        {about.titleLine2}
        <br />
        {about.titleLine3}
      </h2>
      <div className={styles.txt}>
        <p>{about.p1}</p>
        <p>{about.p2}</p>
      </div>
      <PhotoSlot
        src={SITE_IMAGES.aboutDetail.src}
        alt={SITE_IMAGES.aboutDetail.alt[locale]}
        variant="light"
        className={styles.small}
        sizes="(max-width: 820px) 46vw, 16vw"
        objectPosition={SITE_IMAGES.aboutDetail.objectPosition}
      />
    </section>
  );
};
