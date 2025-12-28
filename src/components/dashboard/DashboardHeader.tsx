"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  title: string;
  description?: string;
}

export default function DashboardHeader({
  title,
  description,
}: DashboardHeaderProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Hindari hydration mismatch total
    return (
      <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="h-8 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      </header>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
      {/* Left */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="
            h-10 w-10 rounded-full
            bg-white dark:bg-slate-900
            shadow-sm
            transition-all
            hover:scale-105
            focus-visible:ring-2
            focus-visible:ring-slate-400
            dark:focus-visible:ring-slate-600
          "
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="h-5 w-5 text-yellow-500" />
          ) : (
            <Moon className="h-5 w-5 text-slate-700 dark:text-slate-300" />
          )}
        </Button>
      </div>
    </header>
  );
}
