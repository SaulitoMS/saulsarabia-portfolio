"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const links: { href: string; label: string; external?: boolean }[] = [
  { href: "/proyectos", label: "proyectos" },
  { href: "/sobre-mi", label: "sobre mí" },
  { href: "/contacto", label: "contacto" },
  {
    href: "https://open.spotify.com/playlist/7IWOffpcFA6bUxnye6TAeT?si=ec092a18eb18402b",
    label: "playlist",
    external: true,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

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
      <nav className={styles.nav} aria-label="Principal">
        <Link
          href="/"
          className={styles.logo}
          aria-label="Inicio"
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
        </ul>

        <a
          href="/cv/CV Saul Sarabia.pdf"
          download="Saul-Sarabia-CV.pdf"
          className={styles.cv}
        >
          CV
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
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