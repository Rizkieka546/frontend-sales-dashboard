"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DailySalesData {
  date: string;
  total_amount: number;
}

interface DailySalesChartProps {
  data: DailySalesData[];
}

/* ======================
   Helpers
====================== */
const formatIDRShort = (value: number) => {
  if (value >= 1_000_000) return `Rp${(value / 1_000_000).toFixed(1)}jt`;
  if (value >= 1_000) return `Rp${(value / 1_000).toFixed(0)}rb`;
  return `Rp${value}`;
};

const formatDateShort = (value: string) => {
  const date = new Date(value);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });
};

/* ======================
   Tooltip
====================== */
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white/90 p-3 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {formatDateShort(label!)}
      </p>
      <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
        {new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
          minimumFractionDigits: 0,
        }).format(payload[0].value)}
      </p>
    </div>
  );
}

/* ======================
   Component
====================== */
export default function DailySalesChart({ data }: DailySalesChartProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            className="stroke-slate-200 dark:stroke-slate-800"
          />

          <XAxis
            dataKey="date"
            tickFormatter={formatDateShort}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            width={48}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            tickFormatter={formatIDRShort}
          />

          <Tooltip content={<CustomTooltip />} />

          <Line
            type="monotone"
            dataKey="total_amount"
            stroke="#10b981"
            strokeWidth={2.5}
            dot={false}
            activeDot={{
              r: 5,
              stroke: "#10b981",
              strokeWidth: 2,
              fill: "#ffffff",
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
