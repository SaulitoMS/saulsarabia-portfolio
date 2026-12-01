import Skeleton, {
  SkeletonHeading,
  SkeletonPage,
  SkeletonSection,
} from "@/components/ui/Skeleton/Skeleton";

export default function Loading() {
  return (
    <SkeletonPage>
      <SkeletonSection>
        <SkeletonHeading />
        <div style={{ display: "grid", gap: "1rem", maxWidth: "40rem" }}>
          <Skeleton height="3.5rem" radius="1rem" />
          <Skeleton height="3.5rem" radius="1rem" />
          <Skeleton height="9rem" radius="1rem" />
          <Skeleton width="10rem" height="3.25rem" radius="999px" />
        </div>
      </SkeletonSection>
    </SkeletonPage>
  );
}