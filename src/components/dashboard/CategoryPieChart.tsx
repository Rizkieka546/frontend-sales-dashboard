"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface CategoryData {
  category: string;
  total_amount: number;
  [key: string]: string | number;
}


interface CategoryPieChartProps {
  data: CategoryData[];
}

const COLORS = [
  "#6366f1", // indigo
  "#10b981", // emerald
  "#f59e0b", // amber
  "#0ea5e9", // sky
  "#f43f5e", // rose
  "#8b5cf6", // violet
];

/* ======================
   Helpers
====================== */
const formatIDR = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

/* ======================
   Tooltip
====================== */
function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: any[];
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white/90 p-3 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {payload[0].name}
      </p>
      <p className="text-sm font-bold text-slate-900 dark:text-slate-50">
        {formatIDR(payload[0].value)}
      </p>
    </div>
  );
}

/* ======================
   Legend
====================== */
function CustomLegend({ payload }: any) {
  if (!payload?.length) return null;

  return (
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 pt-4 text-xs">
      {payload.map((entry: any, index: number) => (
        <li
          key={`legend-${index}`}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400"
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="truncate max-w-[120px]">
            {entry.value}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ======================
   Main Component
====================== */
export default function CategoryPieChart({ data }: CategoryPieChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-sm text-slate-500">
        Tidak ada data kategori
      </div>
    );
  }

  const totalAmount = data.reduce(
    (sum, item) => sum + item.total_amount,
    0
  );

  return (
    <div
      role="figure"
      aria-label="Distribusi penjualan per kategori"
      className="relative h-[300px] w-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={4}
            dataKey="total_amount"
            nameKey="category"
            strokeWidth={0}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                className="transition-opacity hover:opacity-80"
              />
            ))}
          </Pie>

          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Center Label */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xs uppercase text-slate-400">
          Total
        </span>
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {formatIDR(totalAmount)}
        </span>
      </div>
    </div>
  );
}
