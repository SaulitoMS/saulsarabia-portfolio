import { ImageResponse } from "next/og";
import { defaultLocale, isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export const alt = "Saúl Sarabia | Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const t = dictionaries[locale];

  const [light, semibold] = await Promise.all([
    fetch(
      new URL("../../assets/fonts/Montserrat-Light.ttf", import.meta.url),
    ).then((res) => res.arrayBuffer()),
    fetch(
      new URL("../../assets/fonts/Montserrat-SemiBold.ttf", import.meta.url),
    ).then((res) => res.arrayBuffer()),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#111113",
          padding: "72px 80px",
          fontFamily: "Montserrat",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
              color: "#fff",
              fontSize: 28,
              fontWeight: 300,
            }}
          >
            {t.meta.jobTitle}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 128,
              lineHeight: 1.05,
              letterSpacing: -3,
            }}
          >
            <span
              style={{
                fontWeight: 300,
                color: "rgba(255,255,255,0.7)",
                marginRight: 32,
              }}
            >
              Saúl
            </span>
            <span style={{ fontWeight: 600, color: "#fff" }}>Sarabia</span>
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 900,
              marginTop: 24,
              fontSize: 32,
              fontWeight: 300,
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            {t.hero.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 300,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          www.saulsarabia.me
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Montserrat", data: light, weight: 300, style: "normal" },
        { name: "Montserrat", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}