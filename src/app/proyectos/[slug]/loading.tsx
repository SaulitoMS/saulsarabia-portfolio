import Skeleton, {
  SkeletonPage,
  SkeletonSection,
  gridStyle,
} from "@/components/ui/Skeleton/Skeleton";

export default function Loading() {
  return (
    <SkeletonPage>
      <SkeletonSection>
        <div style={gridStyle}>
          <div style={{ display: "grid", gap: "1.5rem", alignContent: "start" }}>
            <Skeleton width="12rem" height="1.25rem" />
            <Skeleton width="80%" height="clamp(2.5rem, 5vw, 4rem)" radius="0.75rem" />
            <Skeleton width="100%" height="1rem" />
            <Skeleton width="90%" height="1rem" />
            <Skeleton width="70%" height="1rem" />
            <div style={{ display: "flex", gap: "0.6rem" }}>
              <Skeleton width="5rem" height="2rem" radius="999px" />
              <Skeleton width="5rem" height="2rem" radius="999px" />
            </div>
          </div>
          <Skeleton height="auto" radius="1.5rem" style={{ aspectRatio: "16 / 10" }} />
        </div>
      </SkeletonSection>
    </SkeletonPage>
  );
}