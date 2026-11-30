import SkeletonImage from "@/components/ui/SkeletonImage/SkeletonImage";

import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote: "Lorem Ipsum",
    name: "Saul Sarabia",
    role: "Programador Fullstack @ Uruz",
    avatar: "/images/testimonials/saul.jpeg",
  },
  {
    quote:
      "Lorem Ipsum",
    name: "Saul Sarabia",
    role: "Programador Fullstack @ Uruz",
    avatar: "/images/testimonials/saul.jpeg",
  },
  {
    quote:
      "Lorem Ipsum",
    name: "Saul Sarabia",
    role: "Programador Fullstack @ Uruz",
    avatar: "/images/testimonials/saul.jpeg",
  },
  {
    quote:
      "Lorem Ipsum",
    name: "Saul Sarabia",
    role: "Programador Fullstack @ Uruz",
    avatar: "/images/testimonials/saul.jpeg",
  },
];

function Card({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <figure className={styles.card}>
      <blockquote className={styles.quote}>
        <p>&ldquo;{item.quote}&rdquo;</p>
      </blockquote>
      <figcaption className={styles.author}>
        <SkeletonImage
          src={item.avatar}
          alt={`Foto de ${item.name}`}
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

export default function Testimonials() {
  const colA = testimonials.filter((_, i) => i % 2 === 0);
  const colB = testimonials.filter((_, i) => i % 2 === 1);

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
              Testimonios
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="testimonials-title" className={styles.title}>
            Comentarios <span className={styles.accent}>invaluables</span>
          </h2>

          <p className={styles.subtitle}>
            Lo que queda en la mente de mis excompañeros y clientes después de
            trabajar conmigo, desde distintos puntos de vista.
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.column}>
            {colA.map((item, i) => (
              <Card key={`a-${i}`} item={item} />
            ))}
          </div>
          <div className={`${styles.column} ${styles.offset}`}>
            {colB.map((item, i) => (
              <Card key={`b-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}