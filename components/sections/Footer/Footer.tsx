"use client";

import { BrandLogo } from "@/components/BrandLogo/BrandLogo";
import { WhatsAppLink } from "@/components/WhatsAppLink/WhatsAppLink";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG } from "@/lib/site-config";

import styles from "@/components/sections/Footer/footer.module.css";

export const Footer = (): React.JSX.Element => {
  const { dictionary } = useLocale();
  const { footer } = dictionary;

  return (
    <footer className={styles.footer}>
      <a className={styles.logo} href="#top" aria-label={footer.logo}>
        <BrandLogo
          label={footer.logo}
          place={footer.place}
          tone="dark"
          size="footer"
        />
      </a>
      <ul className={styles.list}>
        <li>
          <a href="#about">{footer.about}</a>
        </li>
        <li>
          <a href="#workplace">{footer.workplace}</a>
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
