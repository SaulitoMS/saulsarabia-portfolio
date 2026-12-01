import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { techCatalog } from "@/data/technologies";
import styles from "./ProjectStory.module.css";
import { getDictionary } from "@/i18n/server";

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

export default async function ProjectStory({ project }: { project: Project }) {
  const { t } = await getDictionary();

  return (
    <div className={styles.wrapper}>
      <section className={styles.section} aria-labelledby="challenge-title">
        <Heading id="challenge-title" lead={t.story.challengeLead}>
          {t.story.challenge}
        </Heading>
        <div className={styles.body}>
          {project.challenge.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="solution-title">
        <Heading id="solution-title" lead={t.story.solutionLead}>
          {t.story.solution}
        </Heading>
        <div className={styles.body}>
          {project.solution.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <h3 className={styles.stackTitle}>{t.story.stack}</h3>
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
        <Heading id="result-title" lead={t.story.resultLead}>
          {t.story.result}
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