import Skeleton, {
  SkeletonCard,
  SkeletonHeading,
  SkeletonPage,
  SkeletonSection,
  gridStyle,
} from "@/components/ui/Skeleton/Skeleton";

export default function Loading() {
  return (
    <SkeletonPage>
      <div style={{ height: "100dvh", display: "grid", placeItems: "center", padding: "0 1rem" }}>
        <div style={{ display: "grid", gap: "1rem", justifyItems: "center", width: "100%" }}>
          <Skeleton width="min(90%, 52rem)" height="clamp(3rem, 11vw, 11rem)" radius="1rem" />
          <Skeleton width="min(70%, 40rem)" height="clamp(3rem, 11vw, 11rem)" radius="1rem" />
          <Skeleton width="min(80%, 28rem)" height="1.25rem" style={{ marginTop: "1.5rem" }} />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <Skeleton width="10rem" height="3.25rem" radius="999px" />
            <Skeleton width="8rem" height="3.25rem" radius="999px" />
          </div>
        </div>
      </div>

      <SkeletonSection>
        <SkeletonHeading />
        <div style={gridStyle}>
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </SkeletonSection>
    </SkeletonPage>
  );
}