import Skeleton, {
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
          <Skeleton height="14rem" radius="1.5rem" />
          <Skeleton height="14rem" radius="1.5rem" />
          <Skeleton height="14rem" radius="1.5rem" />
        </div>
      </SkeletonSection>
    </SkeletonPage>
  );
}