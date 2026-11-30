import Link from "next/link";
import styles from "./CTA.module.css";


export default function CTA() {
  return (
    <section
      id="contacto"
      className={styles.section}
      aria-labelledby="cta-title"
    >
      <div className={styles.inner}>
        <h2 id="cta-title" className={styles.title}>
          ¿Tienes un proyecto <span className={styles.accent}>en mente?</span>
          <br />
          Hagámoslo realidad
        </h2>

        <p className={styles.text}>
          Estoy disponible para nuevos proyectos y colaboraciones. Cuéntame tu
          idea y la convertimos en un producto digital.
        </p>

        <Link href="/contacto" className={styles.button}>
          Hablemos
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </Link>
      </div>
    </section>
  );
}