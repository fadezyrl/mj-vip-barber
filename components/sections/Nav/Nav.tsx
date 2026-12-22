"use client";

import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/BrandLogo/BrandLogo";
import { useLocale } from "@/context/LocaleContext";

import styles from "@/components/sections/Nav/nav.module.css";

const TOP_SHOW_Y = 24;
const SCROLL_DELTA = 8;

export const Nav = (): React.JSX.Element => {
  const { dictionary } = useLocale();
  const { nav } = dictionary;
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const updateNav = (): void => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (y <= TOP_SHOW_Y) {
        setHidden(false);
      } else if (delta > SCROLL_DELTA) {
        setHidden(true);
      } else if (delta < -SCROLL_DELTA) {
        setHidden(false);
      }

      lastY.current = y;
      ticking.current = false;
    };

    const onScroll = (): void => {
      if (ticking.current) {
        return;
      }

      ticking.current = true;
      window.requestAnimationFrame(updateNav);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const showNav = (): void => {
    setHidden(false);
  };

  return (
    <nav
      className={`${styles.nav} ${hidden ? styles.hidden : ""}`}
      aria-label={nav.ariaLabel}
      onFocusCapture={showNav}
    >
      <a className={styles.logo} href="#top" aria-label={nav.logo}>
        <BrandLogo label={nav.logo} place={nav.place} tone="light" size="nav" />
      </a>
      <ul className={styles.list}>
        <li>
          <a href="#about">{nav.about}</a>
        </li>
        <li>
          <a href="#workplace">{nav.workplace}</a>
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
