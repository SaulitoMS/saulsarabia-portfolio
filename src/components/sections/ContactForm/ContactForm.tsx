"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./ContactForm.module.css";
import { sendGAEvent } from "@next/third-parties/google";

type Status = "idle" | "sending" | "success" | "error";
type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Texts = Dictionary["contact"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: Record<Field, string>, t: Texts): Errors {
  const errors: Errors = {};
  if (data.name.trim().length < 2) errors.name = t.errors.name;
  if (!EMAIL_RE.test(data.email.trim())) errors.email = t.errors.email;
  if (data.message.trim().length < 10) errors.message = t.errors.message;
  return errors;
}

export default function ContactForm({ t }: { t: Texts }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const values = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    const found = validate(values, t);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("success");
      sendGAEvent("event", "generate_lead", { method: "contact_form" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className={styles.section} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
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
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {t.badge}
            </span>
            <span className={styles.line} aria-hidden="true" />
          </div>

          <h1 id="contact-title" className={styles.title}>
            {t.titleStart}{" "}
            <span className={styles.accent}>{t.titleAccent}</span>
          </h1>

          <p className={styles.subtitle}>
            {t.subtitleStart}{" "}
            <a href="mailto:saulsarabia2003@gmail.com" className={styles.mail}>
              saulsarabia2003@gmail.com
            </a>
            {t.subtitleEnd}
          </p>
        </div>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="name">{t.name}</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <span id="name-error" className={styles.error}>
                {errors.name}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">{t.email}</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={150}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span id="email-error" className={styles.error}>
                {errors.email}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="subject">
              {t.subject} <span className={styles.optional}>{t.optional}</span>
            </label>
            <input id="subject" name="subject" type="text" maxLength={150} />
          </div>

          <div className={styles.field}>
            <label htmlFor="message">{t.message}</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              maxLength={5000}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <span id="message-error" className={styles.error}>
                {errors.message}
              </span>
            )}
          </div>

          {/* Campo trampa anti-spam: los humanos no lo ven */}
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor="website">{t.trap}</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            className={styles.button}
            disabled={status === "sending"}
          >
            {status === "sending" ? t.sending : t.send}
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
          </button>

          <p className={styles.status} role="status" aria-live="polite">
            {status === "success" && t.success}
            {status === "error" && t.error}
          </p>
        </form>
      </div>
    </section>
  );
}