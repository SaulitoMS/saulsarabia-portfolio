import Image from "next/image";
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
    </section>
  );
}