import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import styles from "./ProjectsGrid.module.css";

export default function ProjectsGrid() {
  return (
    <section className={styles.section} aria-label="Lista de proyectos">
      <ul className={styles.grid}>
        {projects.map((project, i) => (
          <li key={project.slug}>
            <article className={styles.card}>
              <div className={styles.media}>
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  priority={i < 2}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.info}>
                <h2 className={styles.projectTitle}>
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className={styles.cardLink}
                  >
                    {project.title}
                  </Link>
                </h2>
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
    </section>
  );
}