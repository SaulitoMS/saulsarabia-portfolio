import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Inicio">
      <h1 className={styles.title}>
        <span className={styles.srOnly}>Saúl Sarabia, </span>
        <span className={styles.line}>FULL STACK</span>
        <span className={styles.line}>DEVELOPER</span>
      </h1>

      <Image
        src="/images/hero.png"
        alt="Portada del portafolio de Saúl Sarabia, desarrollador full stack"
        fill
        priority
        sizes="100vw"
        className={styles.image}
      />

      <div className={styles.fade} aria-hidden="true" />



      <div className={styles.content}>
        <p className={styles.tagline}>
          Construyo aplicaciones web, móviles y sistemas logísticos de
          principio a fin.
        </p>

        <div className={styles.actions}>
          <Link href="/proyectos" className={styles.primary}>
            Ver proyectos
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
          <Link href="/contacto" className={styles.secondary}>
            Contacto
          </Link>
        </div>
      </div>
    </section>
  );
}