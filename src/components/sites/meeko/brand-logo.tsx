import styles from "./brand-logo.module.css";

export function BrandLogo({ large = false }: { large?: boolean }) {
  return (
    <span className={styles.mark} data-large={large} role="img" aria-label="DJ Good Vibes">
      <span className={styles.meters} aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
      </span>
      <span className={styles.portrait} aria-hidden="true" />
    </span>
  );
}
