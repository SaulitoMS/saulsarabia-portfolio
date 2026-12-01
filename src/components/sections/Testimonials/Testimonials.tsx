import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";
import { getDictionary } from "@/i18n/server";
import styles from "./Testimonials.module.css";

const AVATAR = "/images/testimonials/saul.jpeg";

type Item = { quote: string; name: string; role: string };

function Card({ item, photoOf }: { item: Item; photoOf: string }) {
  return (
    <figure className={styles.card}>
      <blockquote className={styles.quote}>
        <p>&ldquo;{item.quote}&rdquo;</p>
      </blockquote>
      <figcaption className={styles.author}>
        <SkeletonImage
          src={AVATAR}
          alt={`${photoOf} ${item.name}`}
          width={80}
          height={80}
          className={styles.avatar}
        />
        <div>
          <span className={styles.name}>{item.name}</span>
          <span className={styles.role}>{item.role}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export default async function Testimonials() {
  const { t } = await getDictionary();
  const items = t.testimonials.items;
  const colA = items.filter((_, i) => i % 2 === 0);
  const colB = items.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="testimonials"
      className={styles.section}
      aria-labelledby="testimonials-title"
    >
      <div className={styles.inner}>
        <div className={styles.sticky}>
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
                <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <path d="M8 10h.01M12 10h.01M16 10h.01" />
              </svg>
              {t.testimonials.badge}
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="testimonials-title" className={styles.title}>
            {t.testimonials.titleStart}{" "}
            <span className={styles.accent}>{t.testimonials.titleAccent}</span>
          </h2>

          <p className={styles.subtitle}>{t.testimonials.subtitle}</p>
        </div>

        <div className={styles.columns}>
          <div className={styles.column}>
            {colA.map((item, i) => (
              <Card key={`a-${i}`} item={item} photoOf={t.testimonials.photoOf} />
            ))}
          </div>
          <div className={`${styles.column} ${styles.offset}`}>
            {colB.map((item, i) => (
              <Card key={`b-${i}`} item={item} photoOf={t.testimonials.photoOf} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}