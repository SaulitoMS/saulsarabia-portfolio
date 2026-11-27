import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { techCatalog } from "@/data/technologies";
import styles from "./ProjectStory.module.css";

function Heading({
  id,
  lead,
  children,
}: {
  id: string;
  lead: string;
  children: string;
}) {
  return (
    <h2 id={id} className={styles.heading}>
      <em>{lead}</em> {children}
    </h2>
  );
}

export default function ProjectStory({ project }: { project: Project }) {
  return (
    <div className={styles.wrapper}>
      <section className={styles.section} aria-labelledby="challenge-title">
        <Heading id="challenge-title" lead="El">
          reto
        </Heading>
        <div className={styles.body}>
          {project.challenge.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="solution-title">
        <Heading id="solution-title" lead="La">
          solución
        </Heading>
        <div className={styles.body}>
          {project.solution.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <h3 className={styles.stackTitle}>Tecnologías utilizadas</h3>
          <ul className={styles.stack}>
            {project.stack.map((key) => {
              const tech = techCatalog[key];
              const url = `url(/tech/${key}.svg)`;
              return (
                <li key={key} className={styles.chip}>
                  <span
                    className={styles.chipIcon}
                    aria-hidden="true"
                    style={
                      {
                        "--brand": tech.color,
                        maskImage: url,
                        WebkitMaskImage: url,
                      } as CSSProperties
                    }
                  />
                  {tech.name}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="result-title">
        <Heading id="result-title" lead="El">
          resultado
        </Heading>
        <div className={styles.body}>
          {project.result.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>
    </div>
  );
}