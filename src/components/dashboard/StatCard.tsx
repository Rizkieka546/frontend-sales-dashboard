import {
  TrendingUp,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  accentColor: "primary" | "info" | "warning" | "success";
  trendLabel?: string; // default: vs bulan lalu
}

const accentStyles = {
  primary: {
    bar: "bg-indigo-600",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
    iconText: "text-indigo-600 dark:text-indigo-400",
  },
  info: {
    bar: "bg-sky-500",
    iconBg: "bg-sky-100 dark:bg-sky-900/30",
    iconText: "text-sky-600 dark:text-sky-400",
  },
  warning: {
    bar: "bg-amber-500",
    iconBg: "bg-amber-100 dark:bg-amber-900/30",
    iconText: "text-amber-600 dark:text-amber-400",
  },
  success: {
    bar: "bg-emerald-600",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconText: "text-emerald-600 dark:text-emerald-400",
  },
};

export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  accentColor,
  trendLabel = "vs bulan lalu",
}: StatCardProps) {
  const isNumberTrend = typeof trend === "number";
  const isPositive = isNumberTrend && trend > 0;
  const isNegative = isNumberTrend && trend < 0;

  return (
    <section
      aria-label={label}
      className="
        group relative overflow-hidden rounded-xl
        border border-slate-200 dark:border-slate-800
        bg-white dark:bg-slate-900
        p-4 sm:p-5
        transition-shadow duration-300
        hover:shadow-md
      "
    >
      <div className="flex items-start justify-between gap-3 min-w-0">
        {/* CONTENT */}
        <div className="flex-1 min-w-0 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
            {label}
          </p>

          <div className="space-y-1">
            <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 truncate">
              {value}
            </p>

            {isNumberTrend && (
              <div
                className={cn(
                  "flex items-center gap-1 text-xs sm:text-sm font-semibold",
                  isPositive && "text-emerald-600 dark:text-emerald-400",
                  isNegative && "text-rose-600 dark:text-rose-400",
                  trend === 0 &&
                    "text-slate-500 dark:text-slate-400"
                )}
              >
                {isPositive && (
                  <TrendingUp className="h-4 w-4 flex-shrink-0" />
                )}
                {isNegative && (
                  <TrendingDown className="h-4 w-4 flex-shrink-0" />
                )}

                <span>{Math.abs(trend)}%</span>
                <span className="font-normal truncate">
                  {trendLabel}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ICON */}
        <div
          className={cn(
            "flex-shrink-0 rounded-lg p-2 sm:p-3",
            accentStyles[accentColor].iconBg
          )}
        >
          <Icon
            className={cn(
              "h-5 w-5 sm:h-6 sm:w-6",
              accentStyles[accentColor].iconText
            )}
            aria-hidden
          />
        </div>
      </div>

      {/* ACCENT BAR */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-1",
          "origin-left scale-x-0 transition-transform duration-300",
          "group-hover:scale-x-100",
          accentStyles[accentColor].bar
        )}
      />
    </section>
  );
}
