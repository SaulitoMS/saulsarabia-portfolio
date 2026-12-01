import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import styles from "./Hero.module.css";
import { routePath } from "@/i18n/config";

export default async function Hero() {
  const { locale, t } = await getDictionary();

  return (
    <section className={styles.hero} aria-label={t.hero.aria}>
      <h1 className={styles.title}>
        <span className={styles.srOnly}>{t.hero.srName}</span>
        <span className={styles.line}>FULL STACK</span>
        <span className={styles.line}>DEVELOPER</span>
      </h1>

      <Image
        src="/images/hero.webp"
        alt={t.hero.imageAlt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className={styles.image}
      />

      <div className={styles.fade} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.tagline}>{t.hero.tagline}</p>

        <div className={styles.actions}>
          <Link href={routePath(locale, "projects")} className={styles.primary}>
            {t.hero.projects}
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
          <Link href={routePath(locale, "contact")} className={styles.secondary}>
            {t.hero.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}