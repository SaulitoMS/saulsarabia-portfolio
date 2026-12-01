"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { alternatePath, routePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./Navbar.module.css";

const PLAYLIST_URL =
  "https://open.spotify.com/playlist/7IWOffpcFA6bUxnye6TAeT?si=ec092a18eb18402b";

function LanguageSwitch({
  locale,
  pathname,
  label,
  className,
  onNavigate,
}: {
  locale: Locale;
  pathname: string;
  label: string;
  className: string;
  onNavigate: () => void;
}) {
  return (
    <div className={className} role="group" aria-label={label}>
      <Link
        href={alternatePath(pathname, "es")}
        hrefLang="es"
        lang="es"
        aria-label="Español"
        aria-current={locale === "es" ? "true" : undefined}
        className={styles.langBtn}
        onClick={onNavigate}
      >
        ES
      </Link>
      <span aria-hidden="true">/</span>
      <Link
        href={alternatePath(pathname, "en")}
        hrefLang="en"
        lang="en"
        aria-label="English"
        aria-current={locale === "en" ? "true" : undefined}
        className={styles.langBtn}
        onClick={onNavigate}
      >
        EN
      </Link>
    </div>
  );
}

export default function Navbar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary["nav"];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: routePath(locale, "projects"), label: dict.projects },
    { href: routePath(locale, "about"), label: dict.about },
    { href: routePath(locale, "contact"), label: dict.contact },
  ];

  // Bloquea el scroll y permite cerrar con Escape mientras el menú está abierto
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Si la pantalla crece a escritorio con el menú abierto, lo cierra
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1025px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label={dict.aria}>
        <Link
          href={routePath(locale, "home")}
          className={styles.logo}
          aria-label={dict.home}
          onClick={() => setOpen(false)}
        >
          SS
        </Link>

        <ul
          id="menu"
          className={`${styles.links} ${open ? styles.open : ""}`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              {dict.playlist}
            </a>
          </li>

          {/* Selector de idioma dentro del menú (solo móvil/tablet) */}
          <li className={styles.langItem}>
            <LanguageSwitch
              locale={locale}
              pathname={pathname}
              label={dict.language}
              className={styles.langMobile}
              onNavigate={() => setOpen(false)}
            />
          </li>
        </ul>

        <a
          href="/cv/CV Saul Sarabia.pdf"
          download="Saul-Sarabia-CV.pdf"
          className={styles.cv}
        >
          {dict.cv}
        </a>

        {/* Selector de idioma junto al CV (solo escritorio) */}
        <LanguageSwitch
          locale={locale}
          pathname={pathname}
          label={dict.language}
          className={styles.lang}
          onNavigate={() => setOpen(false)}
        />

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? dict.closeMenu : dict.openMenu}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div
        className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
    </header>
  );
}