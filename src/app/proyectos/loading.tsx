import {
  SkeletonCard,
  SkeletonHeading,
  SkeletonPage,
  SkeletonSection,
  gridStyle,
} from "@/components/ui/Skeleton/Skeleton";

export default function Loading() {
  return (
    <SkeletonPage>
      <SkeletonSection>
        <SkeletonHeading />
        <div style={gridStyle}>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </SkeletonSection>
    </SkeletonPage>
  );
}