import Image from "next/image";

import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote: "Mentored our junior devs and fostered a culture of clean code.",
    name: "Mark Chen",
    role: "Senior Engineering Manager @ Atlas Software",
    avatar: "/images/testimonials/mark.jpg",
  },
  {
    quote:
      "He championed our adoption of TypeScript and a new component library. His advocacy for best practices significantly leveled up our codebase quality and team velocity.",
    name: "Ben Carter",
    role: "Software Engineer @ Atlas Software",
    avatar: "/images/testimonials/ben.jpg",
  },
  {
    quote:
      "A rare mix of design taste and code discipline. He doesn't just build features; he builds better developers.",
    name: "Sarah Jones",
    role: "Director of Product @ Blockledge",
    avatar: "/images/testimonials/sarah.jpg",
  },
  {
    quote:
      "Calm, capable, and reliable. The person you want on your side during a critical production issue.",
    name: "Maria Rodriguez",
    role: "CTO @ Blockledge",
    avatar: "/images/testimonials/maria.jpg",
  },
];

function Card({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <figure className={styles.card}>
      <blockquote className={styles.quote}>
        <p>&ldquo;{item.quote}&rdquo;</p>
      </blockquote>
      <figcaption className={styles.author}>
        <Image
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
              Testimonials
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h2 id="testimonials-title" className={styles.title}>
            Past <span className={styles.accent}>priceless</span> comments
          </h2>

          <p className={styles.subtitle}>
            Things that linger in my past co-workers and clients mind after
            working with me from various point of views.
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.column}>
            {colA.map((item) => (
              <Card key={item.name} item={item} />
            ))}
          </div>
          <div className={`${styles.column} ${styles.offset}`}>
            {colB.map((item) => (
              <Card key={item.name} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}