"use client";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { SITE_IMAGES } from "@/data/images";

import styles from "@/components/sections/Vip/vip.module.css";

export const Vip = (): React.JSX.Element => {
  const { dictionary, locale } = useLocale();
  const { vip } = dictionary;

  return (
    <section className={styles.vip}>
      <PhotoSlot
        src={SITE_IMAGES.vip.src}
        alt={SITE_IMAGES.vip.alt[locale]}
        className={styles.bg}
        sizes="100vw"
      />
      <div className={styles.in}>
        <div className={styles.line} aria-hidden="true" />
        <h2>{vip.title}</h2>
        <p>{vip.body}</p>
      </div>
    </section>
  );
};
