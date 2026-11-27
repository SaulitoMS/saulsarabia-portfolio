import styles from "./Experience.module.css";

const experiences = [
  {
    company: "Nombre de la empresa",
    role: "Desarrollador Full Stack",
    period: "2024 - presente",
    highlights: [
      "Describe aquí un logro con resultado medible (por ejemplo, mejora de rendimiento o reducción de errores).",
      "Describe aquí un proyecto o módulo que construiste de principio a fin y las tecnologías que usaste.",
      "Describe aquí una responsabilidad de liderazgo, mentoría o mejora de procesos.",
    ],
  },
  {
    company: "Nombre de la empresa",
    role: "Desarrollador de Software",
    period: "2022 - 2024",
    highlights: [
      "Describe aquí un logro con resultado medible.",
      "Describe aquí una funcionalidad o integración relevante que desarrollaste.",
      "Describe aquí una mejora de calidad, pruebas o despliegue que impulsaste.",
    ],
  },
];

export default function Experience() {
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
              Experiencia
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="experience-title" className={styles.title}>
            Empresas en las que <span className={styles.accent}>he trabajado</span>
          </h2>
        </div>

        <ol className={styles.timeline}>
          {experiences.map((item, i) => (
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
                  {item.highlights.map((text) => (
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