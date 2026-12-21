"use client";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { useLocale } from "@/context/LocaleContext";
import { SITE_IMAGES } from "@/data/images";

import styles from "@/components/sections/Gallery/gallery.module.css";

const SLOT_CLASSES = [
  styles.g1,
  styles.g2,
  styles.g3,
  styles.g4,
  styles.g5,
  styles.g6,
  styles.g7,
  styles.g8,
  styles.g9,
  styles.g10,
] as const;

export const Gallery = (): React.JSX.Element => {
  const { dictionary, locale } = useLocale();
  const { gallery } = dictionary;

  return (
    <section className={styles.gallery} id="craft">
      <h2 className={styles.title}>{gallery.title}</h2>
      <div className={styles.g}>
        {SITE_IMAGES.gallery.map((image, index) => (
          <PhotoSlot
            key={image.src}
            src={image.src}
            alt={image.alt[locale]}
            variant="gallery"
            className={SLOT_CLASSES[index] ?? ""}
            sizes="(max-width: 720px) 90vw, 40vw"
            objectPosition={
              "objectPosition" in image ? image.objectPosition : "center"
            }
          />
        ))}
      </div>
    </section>
  );
};
