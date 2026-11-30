import styles from "./Skills.module.css";

const MAX_LEVEL = 5;

const skillGroups = [
  {
    title: "Desarrollo Frontend",
    skills: [
      { name: "React", level: 5 },
      { name: "Next.js", level: 5 },
      { name: "JavaScript", level: 5 },
      { name: "Tailwind CSS", level: 4 },
      { name: "Angular", level: 3 },
    ],
  },
  {
    title: "Backend y bases de datos",
    skills: [
      { name: "Node.js", level: 5 },
      { name: "Python (Flask)", level: 4 },
      { name: "PostgreSQL", level: 4 },
      { name: "Java (Spring Boot)", level: 3 },
      { name: "C#", level: 4 },
      { name: "C++", level: 3 },
      { name: "MySQL", level: 3 },
    ],
  },
  {
    title: "Desarrollo móvil",
    skills: [
      { name: "Kotlin", level: 4 },
      { name: "Flutter", level: 3 },
    ],
  },
  {
    title: "Web y CMS",
    skills: [
      { name: "WordPress", level: 4 },
      { name: "PHP", level: 4 },
      { name: "SEO técnico", level: 4 },
      { name: "Google Analytics", level: 4 },
    ],
  },
  {
    title: "Infraestructura y herramientas",
    skills: [
      { name: "Git", level: 5 },
      { name: "Docker", level: 4 },
      { name: "Azure", level: 4 },
    ],
  },
];

function Dots({ level }: { level: number }) {
  return (
    <span
      className={styles.dots}
      role="img"
      aria-label={`Nivel ${level} de ${MAX_LEVEL}`}
    >
      {Array.from({ length: MAX_LEVEL }, (_, i) => (
        <span
          key={i}
          className={`${styles.dot} ${i < level ? styles.filled : ""}`}
        />
      ))}
    </span>
  );
}

export default function Skills() {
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
              Habilidades
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="skills-title" className={styles.title}>
            Niveles de <span className={styles.accent}>habilidad</span>
          </h2>
        </div>

        <div className={styles.groups}>
          {skillGroups.map((group) => (
            <article key={group.title} className={styles.group}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.grid}>
                {group.skills.map((skill) => (
                  <li key={skill.name} className={styles.skill}>
                    <span className={styles.name}>{skill.name}</span>
                    <Dots level={skill.level} />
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