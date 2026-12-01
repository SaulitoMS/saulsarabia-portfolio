"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./Navbar.module.css";

function LanguageSwitch({
  locale,
  label,
  className,
  onChange,
}: {
  locale: Locale;
  label: string;
  className: string;
  onChange: (next: Locale) => void;
}) {
  return (
    <div className={className} role="group" aria-label={label}>
      <button
        type="button"
        lang="es"
        aria-label="Español"
        aria-pressed={locale === "es"}
        className={styles.langBtn}
        onClick={() => onChange("es")}
      >
        ES
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        lang="en"
        aria-label="English"
        aria-pressed={locale === "en"}
        className={styles.langBtn}
        onClick={() => onChange("en")}
      >
        EN
      </button>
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
  const router = useRouter();
  const [, startTransition] = useTransition();

  const links: { href: string; label: string; external?: boolean }[] = [
    { href: "/proyectos", label: dict.projects },
    { href: "/sobre-mi", label: dict.about },
    { href: "/contacto", label: dict.contact },
    {
      href: "https://open.spotify.com/playlist/7IWOffpcFA6bUxnye6TAeT?si=ec092a18eb18402b",
      label: dict.playlist,
      external: true,
    },
  ];

  function changeLocale(next: Locale) {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax${
      location.protocol === "https:" ? "; secure" : ""
    }`;
    setOpen(false);
    startTransition(() => router.refresh());
  }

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
          href="/"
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
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              )}
            </li>
          ))}

          {/* Selector de idioma dentro del menú (solo móvil/tablet) */}
          <li className={styles.langItem}>
            <LanguageSwitch
              locale={locale}
              label={dict.language}
              className={styles.langMobile}
              onChange={changeLocale}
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
          label={dict.language}
          className={styles.lang}
          onChange={changeLocale}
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