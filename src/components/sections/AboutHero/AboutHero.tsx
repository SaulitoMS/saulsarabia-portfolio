import styles from "./AboutHero.module.css";

export default function AboutHero() {
  return (
    <section className={styles.hero} aria-labelledby="about-hero-title">
      <div className={styles.inner}>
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
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
            </svg>
            Sobre mí
          </span>
          <span className={styles.line} aria-hidden="true" />
        </div>

        <h1 id="about-hero-title" className={styles.title}>
          Ingeniero en software que convierte <span className={styles.accent}>ideas</span> en productos
          reales
        </h1>

        <p className={styles.description}>
          Soy Saúl Sarabia, ingeniero en software egresado en 2025 de la
          Universidad Autónoma de Occidente y desarrollador full stack con dos
          años de experiencia construyendo aplicaciones web de principio a fin:
          desde el diseño de la interfaz y la lógica del servidor hasta la base
          de datos y el despliegue en la nube. Me apasiona escribir código
          limpio, cuidar el rendimiento y crear soluciones que resuelvan
          problemas concretos para las personas y los negocios.
        </p>
      </div>
    </section>
  );
}