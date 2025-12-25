import LoadingSkeleton from "@/components/dashboard/LoadingSkeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <div className="container px-8 py-8">
        <LoadingSkeleton />
      </div>
    </div>
  );
}
