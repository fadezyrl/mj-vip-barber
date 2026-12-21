"use client";

import { useLocale } from "@/context/LocaleContext";

import styles from "@/components/sections/Quote/quote.module.css";

export const Quote = (): React.JSX.Element => {
  const { dictionary } = useLocale();
  const { quote } = dictionary;

  return (
    <section className={styles.quote}>
      <h2>{quote.title}</h2>
      <blockquote>{quote.text}</blockquote>
      <cite>{quote.cite}</cite>
    </section>
  );
};
