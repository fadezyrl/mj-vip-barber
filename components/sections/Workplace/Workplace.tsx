"use client";

import { useEffect, useRef, useState } from "react";

import { PhotoSlot } from "@/components/PhotoSlot/PhotoSlot";
import { WhatsAppLink } from "@/components/WhatsAppLink/WhatsAppLink";
import { useLocale } from "@/context/LocaleContext";
import { SITE_IMAGES } from "@/data/images";

import styles from "@/components/sections/Workplace/workplace.module.css";

export const Workplace = (): React.JSX.Element => {
  const { dictionary, locale } = useLocale();
  const { workplace } = dictionary;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMotion = (): void => {
      setAllowMotion(!media.matches);
    };

    syncMotion();
    media.addEventListener("change", syncMotion);

    return () => {
      media.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (!allowMotion) {
      video.pause();
      return;
    }

    const playVideo = async (): Promise<void> => {
      try {
        await video.play();
      } catch {
        video.pause();
      }
    };

    void playVideo();
  }, [allowMotion]);

  return (
    <section className={styles.workplace} id="workplace">
      <div className={styles.copy}>
        <small className={styles.eyebrow}>{workplace.eyebrow}</small>
        <h2 className={styles.title}>{workplace.title}</h2>
        <p className={styles.body}>{workplace.body}</p>
        <p className={styles.note}>{workplace.note}</p>
        <WhatsAppLink className={styles.cta} fallbackHref="#book">
          {workplace.cta}
        </WhatsAppLink>
      </div>
      <div className={styles.media}>
        <PhotoSlot
          src={SITE_IMAGES.workplace.work.src}
          alt={SITE_IMAGES.workplace.work.alt[locale]}
          className={styles.work}
          sizes="(max-width: 820px) 100vw, 48vw"
          objectPosition={SITE_IMAGES.workplace.work.objectPosition}
        />
        <PhotoSlot
          src={SITE_IMAGES.workplace.interior.src}
          alt={SITE_IMAGES.workplace.interior.alt[locale]}
          className={styles.interior}
          sizes="(max-width: 820px) 100vw, 28vw"
        />
        <figure className={styles.videoWrap}>
          <video
            ref={videoRef}
            className={styles.video}
            muted
            loop
            playsInline
            preload="metadata"
            poster={SITE_IMAGES.workplace.video.poster}
            aria-label={SITE_IMAGES.workplace.video.alt[locale]}
          >
            <source src={SITE_IMAGES.workplace.video.src} type="video/mp4" />
          </video>
        </figure>
      </div>
    </section>
  );
};
