"use client";

import { useLocale } from "@/context/LocaleContext";

import styles from "@/components/sections/Services/services.module.css";

export const Services = (): React.JSX.Element => {
  const { dictionary } = useLocale();
  const { services } = dictionary;

  return (
    <section className={styles.services} id="services">
      <h2 className={styles.title}>{services.title}</h2>
      {services.items.map((item) => (
        <div className={styles.svc} key={item.name}>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
      ))}
      <p className={styles.note}>{services.note}</p>
    </section>
  );
};
