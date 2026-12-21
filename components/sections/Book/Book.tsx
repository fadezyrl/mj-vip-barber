"use client";

import { WhatsAppLink } from "@/components/WhatsAppLink/WhatsAppLink";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG } from "@/lib/site-config";
import { getDisplayPhone, getTelHref } from "@/lib/whatsapp";

import styles from "@/components/sections/Book/book.module.css";

export const Book = (): React.JSX.Element => {
  const { dictionary } = useLocale();
  const { book } = dictionary;
  const telHref = getTelHref();
  const displayPhone = getDisplayPhone();

  return (
    <section className={styles.book} id="book">
      <h2 className={styles.title}>{book.title}</h2>
      <div className={styles.row}>
        <WhatsAppLink className={styles.wa} fallbackHref="#book">
          <small>{book.whatsappLabel}</small>
          {book.whatsappCta}
        </WhatsAppLink>
        <div className={styles.info}>
          <div>
            <b>{book.locationLabel}</b>
            {book.locationValue}
          </div>
          <div>
            <b>{book.phoneLabel}</b>
            {telHref && displayPhone ? (
              <a href={telHref}>{displayPhone}</a>
            ) : (
              <a href="#book">{book.phonePlaceholder}</a>
            )}
          </div>
          <div>
            <b>{book.hoursLabel}</b>
            {book.hoursValue}
          </div>
          <div>
            <b>{book.instagramLabel}</b>
            <a
              href={SITE_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {SITE_CONFIG.instagram.handle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
