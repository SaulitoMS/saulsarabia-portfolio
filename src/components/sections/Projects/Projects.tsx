import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import { projects } from "@/data/projects";
import styles from "./Projects.module.css";




export default function Projects() {
  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-title"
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
                <rect x="2" y="4" width="14" height="10" rx="1.5" />
                <path d="M6 18h6" />
                <rect x="15" y="10" width="7" height="11" rx="1.5" />
              </svg>
              Proyectos
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="projects-title" className={styles.title}>
            Proyectos <span className={styles.accent}>destacados</span>
          </h2>

          <p className={styles.subtitle}>
            El nivel de calidad que busco alcanzar cada vez que me pongo a
            trabajar en algo nuevo.
          </p>
        </div>

        <ul className={styles.list}>
          {projects.map((project) => (
            <li key={project.title}>
              <article className={styles.card}>
                <div className={styles.media}>
                  <SkeletonImage
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 60vw"
                    className={styles.image}
                  />
                </div>

                <div className={styles.info}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <span className={styles.role}>{project.role}</span>
                  <p className={styles.description}>{project.description}</p>
                  <ul className={styles.tags}>
                    {project.tags.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}