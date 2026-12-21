import styles from "@/components/BrandLogo/brand-logo.module.css";

type BrandLogoProps = {
  label: string;
  place: string;
  tone?: "light" | "dark";
  size?: "nav" | "footer";
};

export const BrandLogo = ({
  label,
  place,
  tone = "light",
  size = "nav",
}: BrandLogoProps): React.JSX.Element => {
  const classes = [styles.logo, styles[tone], styles[size]]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      <svg
        className={styles.mark}
        viewBox="0 0 56 56"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="1.25"
          y="1.25"
          width="53.5"
          height="53.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect
          x="5.25"
          y="5.25"
          width="45.5"
          height="45.5"
          fill="none"
          stroke="var(--champ)"
          strokeWidth="0.85"
        />
        <text
          className={styles.monogram}
          x="28"
          y="32.5"
          textAnchor="middle"
        >
          MJ
        </text>
        <text className={styles.vip} x="28" y="44.5" textAnchor="middle">
          VIP
        </text>
      </svg>
      <span className={styles.wordmark}>
        <span className={styles.brand}>{label}</span>
        <span className={styles.place}>{place}</span>
      </span>
    </span>
  );
};
