interface SkeletonProps {
  className?: string;
}

/**
 * Animated placeholder block for loading states.
 * Uses the same `animate-pulse bg-brand-subtle` pattern as the
 * OverviewPage skeletons. Pass width/height/rounded via className.
 */
export default function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={["animate-pulse rounded-lg bg-brand-subtle", className]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    />
  );
}
