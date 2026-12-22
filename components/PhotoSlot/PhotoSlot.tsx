"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import styles from "@/components/PhotoSlot/photo-slot.module.css";

type PhotoSlotProps = {
  src: string;
  alt: string;
  className?: string;
  variant?: "default" | "light" | "gallery";
  priority?: boolean;
  sizes?: string;
  objectPosition?: string;
};

export const PhotoSlot = ({
  src,
  alt,
  className = "",
  variant = "default",
  priority = false,
  sizes = "(max-width: 820px) 100vw, 50vw",
  objectPosition = "center",
}: PhotoSlotProps): React.JSX.Element => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      node.classList.add(styles.in);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.in);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const classes = [
    styles.ph,
    variant === "light" ? styles.light : "",
    variant === "gallery" ? styles.gallery : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <figure ref={ref} className={classes}>
      <Image
        src={src}
        alt={alt}
        fill
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes}
        className={styles.image}
        style={{ objectPosition }}
      />
    </figure>
  );
};
