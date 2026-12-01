import Link from "next/link";
import { getDictionary } from "@/i18n/server";
import styles from "./CTA.module.css";
import { routePath } from "@/i18n/config";

export default async function CTA() {
  const { locale, t } = await getDictionary();

  return (
    <section
      id="contacto"
      className={styles.section}
      aria-labelledby="cta-title"
    >
      <div className={styles.inner}>
        <h2 id="cta-title" className={styles.title}>
          {t.cta.titleStart}{" "}
          <span className={styles.accent}>{t.cta.titleAccent}</span>
          <br />
          {t.cta.titleEnd}
        </h2>

        <p className={styles.text}>{t.cta.text}</p>

        <Link href={routePath(locale, "contact")} className={styles.button}>
          {t.cta.button}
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