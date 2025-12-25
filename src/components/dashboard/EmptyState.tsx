import { BarChart3 } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900">
      <div className="rounded-full bg-slate-100 p-4 dark:bg-slate-800">
        <BarChart3 className="h-8 w-8 text-slate-500 dark:text-slate-400" />
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
        No data available
      </h3>

      <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
        There's no sales data to display at the moment.
        <br />
        Check back later or add some records to get started.
      </p>
    </div>
  );
}
