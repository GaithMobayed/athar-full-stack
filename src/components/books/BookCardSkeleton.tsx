import Skeleton from "@@/components/ui/skeleton";

/** Skeleton placeholder matching the BookCard layout. */
export default function BookCardSkeleton() {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface p-1.5 shadow-card">
      <div className="relative">
        <Skeleton className="aspect-[4/5] w-full rounded-lg" />
      </div>
      <Skeleton className="mt-2 h-4 w-3/4 rounded" />
      <Skeleton className="mt-1 h-3 w-1/2 rounded" />
      <div className="mt-2 flex justify-between border-t border-line pt-2">
        <Skeleton className="h-6 w-16 rounded-lg" />
        <Skeleton className="h-3 w-10 rounded" />
      </div>
    </div>
  );
}
