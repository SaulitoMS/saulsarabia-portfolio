import { getDictionary } from "@/i18n/server";
import styles from "./Skills.module.css";

const MAX_LEVEL = 5;

function Dots({ level, label }: { level: number; label: string }) {
  return (
    <span className={styles.dots} role="img" aria-label={label}>
      {Array.from({ length: MAX_LEVEL }, (_, i) => (
        <span
          key={i}
          className={`${styles.dot} ${i < level ? styles.filled : ""}`}
        />
      ))}
    </span>
  );
}

export default async function Skills() {
  const { t } = await getDictionary();

  return (
    <section
      id="skills"
      className={styles.section}
      aria-labelledby="skills-title"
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
                <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
              </svg>
              {t.skills.badge}
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="skills-title" className={styles.title}>
            {t.skills.titleStart}{" "}
            <span className={styles.accent}>{t.skills.titleAccent}</span>
          </h2>
        </div>

        <div className={styles.groups}>
          {t.skills.groups.map((group) => (
            <article key={group.title} className={styles.group}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.grid}>
                {group.skills.map((skill) => (
                  <li key={skill.name} className={styles.skill}>
                    <span className={styles.name}>{skill.name}</span>
                    <Dots
                      level={skill.level}
                      label={`${t.skills.level} ${skill.level} ${t.skills.of} ${MAX_LEVEL}`}
                    />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}