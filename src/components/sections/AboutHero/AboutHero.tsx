import { getDictionary } from "@/i18n/server";
import styles from "./AboutHero.module.css";

export default async function AboutHero() {
  const { t } = await getDictionary();

  return (
    <section className={styles.hero} aria-labelledby="about-hero-title">
      <div className={styles.inner}>
        <div className={styles.badgeRow}>
          <span className={styles.badge}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
            </svg>
            {t.about.badge}
          </span>
          <span className={styles.line} aria-hidden="true" />
        </div>

        <h1 id="about-hero-title" className={styles.title}>
          {t.about.titleStart}{" "}
          <span className={styles.accent}>{t.about.titleAccent}</span>{" "}
          {t.about.titleEnd}
        </h1>

        <p className={styles.description}>{t.about.description}</p>
      </div>
    </section>
  );
}