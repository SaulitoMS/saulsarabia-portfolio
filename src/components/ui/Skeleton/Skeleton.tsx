import type { CSSProperties, ReactNode } from "react";
import { getDictionary } from "@/i18n/server";

type SkeletonProps = {
  width?: string;
  height?: string;
  radius?: string;
  style?: CSSProperties;
};

export default function Skeleton({
  width = "100%",
  height = "1rem",
  radius = "0.5rem",
  style,
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className="skeleton"
      style={{ display: "block", width, height, borderRadius: radius, ...style }}
    />
  );
}

export async function SkeletonPage({ children }: { children: ReactNode }) {
  const { t } = await getDictionary();

  return (
    <main role="status" aria-busy="true" aria-label={t.loading}>
      {children}
    </main>
  );
}

export function SkeletonSection({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        maxWidth: 1600,
        margin: "0 auto",
        padding:
          "clamp(8rem, 16vw, 12rem) clamp(1rem, 3vw, 2.5rem) clamp(3rem, 8vw, 6rem)",
      }}
    >
      {children}
    </div>
  );
}

export function SkeletonHeading() {
  return (
    <div style={{ display: "grid", gap: "1.25rem", marginBottom: "3rem" }}>
      <Skeleton width="9rem" height="2.8rem" radius="999px" />
      <Skeleton width="min(100%, 30rem)" height="clamp(2.5rem, 5vw, 4rem)" radius="0.75rem" />
      <Skeleton width="min(100%, 26rem)" height="1rem" />
      <Skeleton width="min(80%, 20rem)" height="1rem" />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div
      style={{
        display: "grid",
        gap: "1.5rem",
        padding: "clamp(1rem, 2vw, 2rem)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "2rem",
      }}
    >
      <Skeleton height="auto" radius="1.5rem" style={{ aspectRatio: "16 / 10" }} />
      <Skeleton width="60%" height="1.6rem" />
      <Skeleton width="90%" height="1rem" />
      <div style={{ display: "flex", gap: "0.6rem" }}>
        <Skeleton width="5rem" height="2rem" radius="999px" />
        <Skeleton width="5rem" height="2rem" radius="999px" />
        <Skeleton width="5rem" height="2rem" radius="999px" />
      </div>
    </div>
  );
}

export const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 28rem), 1fr))",
  gap: "2rem",
};