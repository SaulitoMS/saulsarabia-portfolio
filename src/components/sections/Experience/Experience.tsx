import { getDictionary } from "@/i18n/server";
import styles from "./Experience.module.css";
import type { Dictionary } from "@/i18n/dictionaries";

type ExperienceItem = Dictionary["experience"]["items"][number];

export default async function Experience() {
  const { t } = await getDictionary();

  return (
    <section
      id="experiencia"
      className={styles.section}
      aria-labelledby="experience-title"
    >
      <div className={styles.inner}>
        <div className={styles.sticky}>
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
                <line x1="6" y1="3" x2="6" y2="15" />
                <circle cx="18" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <path d="M18 9a9 9 0 0 1-9 9" />
              </svg>
              {t.experience.badge}
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="experience-title" className={styles.title}>
            {t.experience.titleStart}{" "}
            <span className={styles.accent}>{t.experience.titleAccent}</span>
          </h2>
        </div>

        <ol className={styles.timeline}>
          {t.experience.items.map((item: ExperienceItem, i: number) => (
            <li key={`${item.company}-${i}`} className={styles.item}>
              <span className={styles.marker} aria-hidden="true" />
              <div className={styles.content}>
                <h3 className={styles.company}>{item.company}</h3>
                <p className={styles.meta}>
                  <span>{item.role}</span>
                  <span className={styles.separator} aria-hidden="true" />
                  <em>{item.period}</em>
                </p>
                <ul className={styles.highlights}>
                  {item.highlights.map((text: string) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}