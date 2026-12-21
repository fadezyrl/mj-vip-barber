"use client";

import { useLocale } from "@/context/LocaleContext";

import styles from "@/components/sections/Nav/nav.module.css";

export const Nav = (): React.JSX.Element => {
  const { dictionary } = useLocale();
  const { nav } = dictionary;

  return (
    <nav className={styles.nav} aria-label={nav.ariaLabel}>
      <a className={styles.logo} href="#top">
        {nav.logo}
      </a>
      <ul className={styles.list}>
        <li>
          <a href="#about">{nav.about}</a>
        </li>
        <li>
          <a href="#services">{nav.services}</a>
        </li>
        <li>
          <a href="#craft">{nav.craft}</a>
        </li>
        <li>
          <a href="#book">{nav.reserve}</a>
        </li>
      </ul>
    </nav>
  );
};
