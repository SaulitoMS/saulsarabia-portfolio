import Link from "next/link";
import { routePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import styles from "./NotFound.module.css";

export default async function NotFoundSection() {
  const { locale, t } = await getDictionary();

  return (
    <section className={styles.section} aria-labelledby="not-found-title">
      <div className={styles.inner}>
        <div className={styles.badgeRow}>
          <span className={styles.badge}>{t.notFound.badge}</span>
          <span className={styles.line} aria-hidden="true" />
        </div>

        <p className={styles.code} aria-hidden="true">
          404
        </p>

        <h1 id="not-found-title" className={styles.title}>
          {t.notFound.titleStart}{" "}
          <span className={styles.accent}>{t.notFound.titleAccent}</span>
        </h1>

        <p className={styles.text}>{t.notFound.text}</p>

        <div className={styles.actions}>
          <Link href={routePath(locale, "home")} className={styles.primary}>
            {t.notFound.home}
          </Link>
          <Link href={routePath(locale, "projects")} className={styles.secondary}>
            {t.notFound.projects}
          </Link>
        </div>
      </div>
    </section>
  );
}