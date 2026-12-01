
import { siteConfig } from "@/config/site";
import styles from "./Footer.module.css";
import Link from "next/link";
import { getDictionary } from "@/i18n/server";


const links: {
  href: string;
  key: "projects" | "about" | "contact" | "playlist";
  external?: boolean;
}[] = [
  { href: "/proyectos", key: "projects" },
  { href: "/sobre-mi", key: "about" },
  { href: "/contacto", key: "contact" },
  {
    href: "https://open.spotify.com/playlist/7IWOffpcFA6bUxnye6TAeT?si=ec092a18eb18402b",
    key: "playlist",
    external: true,
  },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/saulitoss/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/saulitoss03/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5v.01" />
      </>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/SaulitoMS",
    icon: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
  },
];

export default async function Footer() {
  const { t } = await getDictionary();

  return (
    <footer className={styles.footer}>
      <p className={styles.brand}>{siteConfig.name}</p>

      <div className={styles.bottom}>
        <nav aria-label={t.footer.aria}>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.nav[link.key]}
                  </a>
                ) : (
                  <Link href={link.href}>{t.nav[link.key]}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <ul className={styles.socials}>
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={social.label}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {social.icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} {siteConfig.name}.{" "}
          {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}