import LoadingSkeleton from "@/components/dashboard/LoadingSkeleton";

export default function Loading() {
  return (
    <div
      className="min-h-screen bg-slate-50 dark:bg-slate-950/50"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <LoadingSkeleton />
      </div>
    </div>
  );
}
