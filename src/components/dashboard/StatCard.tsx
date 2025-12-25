import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  accentColor: "primary" | "info" | "warning" | "success";
}

/**
 * Accent color system (VALID Tailwind)
 */
const accentStyles = {
  primary: {
    bar: "bg-emerald-600",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    iconText: "text-emerald-600 dark:text-emerald-400",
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
    bar: "bg-green-600",
    iconBg: "bg-green-100 dark:bg-green-900/30",
    iconText: "text-green-600 dark:text-green-400",
  },
};

export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  accentColor,
}: StatCardProps) {
  const isPositive = trend !== undefined && trend >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <div className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white p-5 transition-all duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {label}
          </p>

          <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {value}
          </p>

          {trend !== undefined && (
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                isPositive
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              )}
            >
              <TrendIcon className="h-4 w-4" />
              <span>{Math.abs(trend)}%</span>
              <span className="font-normal text-slate-500 dark:text-slate-400">
                vs last month
              </span>
            </div>
          )}
        </div>

        <div
          className={cn(
            "rounded-lg p-2.5",
            accentStyles[accentColor].iconBg
          )}
        >
          <Icon
            className={cn(
              "h-5 w-5",
              accentStyles[accentColor].iconText
            )}
          />
        </div>
      </div>

      {/* Accent bar */}
      <div
        className={cn(
          "absolute bottom-0 left-0 h-1 w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100",
          accentStyles[accentColor].bar
        )}
      />
    </div>
  );
}
