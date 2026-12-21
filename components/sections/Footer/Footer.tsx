"use client";

import { WhatsAppLink } from "@/components/WhatsAppLink/WhatsAppLink";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG } from "@/lib/site-config";

import styles from "@/components/sections/Footer/footer.module.css";

export const Footer = (): React.JSX.Element => {
  const { dictionary } = useLocale();
  const { footer } = dictionary;

  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>{footer.logo}</div>
      <ul className={styles.list}>
        <li>
          <a href="#about">{footer.about}</a>
        </li>
        <li>
          <a href="#services">{footer.services}</a>
        </li>
        <li>
          <a href="#craft">{footer.craft}</a>
        </li>
        <li>
          <a
            href={SITE_CONFIG.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {footer.instagram}
          </a>
        </li>
        <li>
          <WhatsAppLink fallbackHref="#book">{footer.whatsapp}</WhatsAppLink>
        </li>
      </ul>
      <small className={styles.copy}>{footer.copyright}</small>
    </footer>
  );
};
