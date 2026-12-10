import styles from "./author-column-banner.module.css";

export const AUTHOR_COLUMN_RUBRIC = "Мысли вслух о бизнесе и ИИ";

export function AuthorColumnBanner() {
  return (
    <div className={styles.banner}>
      <div className={styles.avatar} aria-hidden="true" />
      <p className={styles.title}>{AUTHOR_COLUMN_RUBRIC}</p>
    </div>
  );
}
