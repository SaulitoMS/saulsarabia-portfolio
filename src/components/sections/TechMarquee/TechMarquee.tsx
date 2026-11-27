import type { CSSProperties } from "react";
import { marqueeTechs, techCatalog } from "@/data/technologies";
import styles from "./TechMarquee.module.css";

const technologies = marqueeTechs.map((key) => ({
  key,
  ...techCatalog[key],
}));

const loop = [
  ...technologies,
  ...technologies,
  ...technologies,
  ...technologies,
];

export default function TechMarquee() {
  return (
    <section className={styles.section} aria-label="Tecnologías que uso">
      <div className={styles.marquee}>
        <ul className={styles.track}>
          {loop.map((tech, i) => {
            const isCopy = i >= technologies.length;
            const url = `url(/tech/${tech.key}.svg)`;
            return (
              <li key={i} className={styles.item} aria-hidden={isCopy}>
                <span
                  className={styles.logo}
                  role="img"
                  aria-label={isCopy ? undefined : tech.name}
                  style={
                    {
                      "--brand": tech.color,
                      maskImage: url,
                      WebkitMaskImage: url,
                    } as CSSProperties
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}