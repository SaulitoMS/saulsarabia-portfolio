import { getDictionary } from "@/i18n/server";
import styles from "./ProjectsHero.module.css";

export default async function ProjectsHero() {
  const { t } = await getDictionary();

  return (
    <section className={styles.hero} aria-labelledby="projects-hero-title">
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
              <rect x="2" y="4" width="14" height="10" rx="1.5" />
              <path d="M6 18h6" />
              <rect x="15" y="10" width="7" height="11" rx="1.5" />
            </svg>
            {t.projectsHero.badge}
          </span>
          <span className={styles.line} aria-hidden="true" />
        </div>

        <h1 id="projects-hero-title" className={styles.title}>
          {t.projectsHero.titleStart}{" "}
          <span className={styles.accent}>{t.projectsHero.titleAccent}</span>{" "}
          {t.projectsHero.titleEnd}
        </h1>

        <p className={styles.subtitle}>{t.projectsHero.subtitle}</p>
      </div>
    </section>
  );
}