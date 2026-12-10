import styles from "./author-column-banner.module.css";

export const AUTHOR_COLUMN_RUBRIC = "Мысли вслух о бизнесе и ИИ";

export function AuthorColumnBanner() {
  return (
    <div className={styles.banner}>
      <div className={styles.avatar} aria-hidden="true" />
      <div className={styles.copy}>
        <p className={styles.brand}>
          <span className={styles.mark} aria-hidden="true" />
          AI Consult
        </p>
        <p className={styles.title}>{AUTHOR_COLUMN_RUBRIC}</p>
      </div>
    </div>
  );
}
