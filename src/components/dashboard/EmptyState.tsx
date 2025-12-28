"use client";

import { BarChart3, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function EmptyState({ message, onRetry }: EmptyStateProps) {
  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-12 transition-all dark:border-slate-800 dark:bg-slate-900/50">
      <div className="relative">
        <div className="absolute -inset-1 rounded-full bg-slate-100 blur-sm dark:bg-slate-800" />
        <div className="relative rounded-full bg-white p-6 shadow-sm dark:bg-slate-800">
          <BarChart3 className="h-10 w-10 text-slate-400 dark:text-slate-500" />
        </div>
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-slate-100">
        Data Tidak Ditemukan
      </h3>

      <p className="mt-2 max-w-[280px] text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {message || "Saat ini belum ada data penjualan yang bisa ditampilkan. Silakan tambahkan data baru atau periksa kembali nanti."}
      </p>

      {onRetry && (
        <Button 
          variant="outline" 
          onClick={onRetry}
          className="mt-6 flex items-center gap-2 rounded-full px-6 transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <RefreshCcw className="h-4 w-4" />
          Muat Ulang Data
        </Button>
      )}
    </div>
  );
}