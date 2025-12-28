"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface CategoryData {
  category: string;
  total_amount: number;
}

interface CategoryTableProps {
  data: CategoryData[];
}

/* ======================
   Helpers
====================== */
const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

/* ======================
   Main Component
====================== */
export default function CategoryTable({ data }: CategoryTableProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-[240px] items-center justify-center text-sm text-slate-500">
        Tidak ada data kategori
      </div>
    );
  }

  const sortedData = [...data].sort(
    (a, b) => b.total_amount - a.total_amount
  );

  return (
    <div className="relative w-full overflow-x-auto">
      <Table>
        <TableHeader className="bg-slate-50 dark:bg-slate-800/40">
          <TableRow className="border-slate-200 dark:border-slate-800">
            <TableHead className="w-[56px] px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              #
            </TableHead>

            <TableHead className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Kategori
            </TableHead>

            <TableHead className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Pendapatan
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {sortedData.map((item, index) => (
            <TableRow
              key={item.category}
              className={cn(
                "border-slate-100 dark:border-slate-800",
                "transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
              )}
            >
              {/* Rank */}
              <TableCell className="px-4 py-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
                {index + 1}
              </TableCell>

              {/* Category */}
              <TableCell className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full flex-shrink-0",
                      index === 0 && "bg-emerald-500",
                      index === 1 && "bg-sky-500",
                      index === 2 && "bg-amber-500",
                      index > 2 && "bg-slate-400"
                    )}
                  />
                  <span className="truncate">
                    {item.category}
                  </span>
                </div>
              </TableCell>

              {/* Amount */}
              <TableCell className="px-4 py-3 text-right font-semibold text-slate-900 dark:text-slate-100">
                {formatRupiah(item.total_amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
