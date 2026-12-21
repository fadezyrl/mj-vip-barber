"use client";

import { WhatsAppLink } from "@/components/WhatsAppLink/WhatsAppLink";
import { useLocale } from "@/context/LocaleContext";

import styles from "@/components/sections/StickyCta/sticky-cta.module.css";

export const StickyCta = (): React.JSX.Element => {
  const { dictionary } = useLocale();

  return (
    <WhatsAppLink className={styles.sticky} fallbackHref="#book">
      {dictionary.sticky.cta}
    </WhatsAppLink>
  );
};
