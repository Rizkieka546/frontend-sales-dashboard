import {
  Database,
  CircleDollarSign,
  BarChart3,
  TrendingUp,
} from "lucide-react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import DailySalesChart from "@/components/dashboard/DailySalesChart";
import YearlySalesChart from "@/components/dashboard/YearlySalesChart";
import CategoryPieChart from "@/components/dashboard/CategoryPieChart";
import CategoryTable from "@/components/dashboard/CategoryTable";
import EmptyState from "@/components/dashboard/EmptyState";

import {
  fetchSummary,
  fetchDailyTimeSeries,
  fetchMonthlyTimeSeries,
  fetchCategory,
} from "@/lib/api";

/**
 * Helper format Rupiah
 */
const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

export default async function DashboardPage() {
  try {
    const [
      summary,
      dailySeries,
      monthlySeries,
      categories,
    ] = await Promise.all([
      fetchSummary(),
      fetchDailyTimeSeries(),
      fetchMonthlyTimeSeries(),
      fetchCategory(),
    ]);

    if (!summary || !dailySeries?.length || !monthlySeries?.length) {
      return <EmptyState />;
    }

    return (
      <div className="w-full bg-slate-50 dark:bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          
          {/* HEADER */}
          <DashboardHeader
            title="Sales Dashboard Eka"
            description="Pantau performa penjualan harian dan tren tahunan secara menyeluruh."
          />

          {/* STAT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Total Rekaman"
              value={summary.total_records.toLocaleString("id-ID")}
              icon={Database}
              accentColor="primary"
            />

            <StatCard
              label="Total Pendapatan"
              value={formatRupiah(summary.total_amount)}
              icon={CircleDollarSign}
              accentColor="success"
            />

            <StatCard
              label="Rata-rata Pendapatan"
              value={formatRupiah(summary.average_amount)}
              icon={BarChart3}
              accentColor="info"
            />

            <StatCard
              label="Pertumbuhan"
              value={`${summary.growth_percentage}%`}
              trend={summary.growth_percentage}
              icon={TrendingUp}
              accentColor="warning"
            />
          </div>

          {/* DAILY + YEARLY CHART */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            
            {/* DAILY */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <h3 className="text-lg font-semibold mb-1">
                Penjualan Harian
              </h3>
              <p className="text-sm text-slate-500 mb-4">
                Fluktuasi pendapatan per hari
              </p>

              <DailySalesChart data={dailySeries} />
            </div>

            {/* YEARLY */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <h3 className="text-lg font-semibold mb-1">
                Penjualan Tahunan
              </h3>
              <p className="text-sm text-slate-500 mb-4">
                Akumulasi pendapatan per bulan
              </p>

              <YearlySalesChart data={monthlySeries} />
            </div>
          </div>

          {/* CATEGORY */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* PIE */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <h3 className="mb-4 text-base sm:text-lg font-semibold">
                Distribusi Kategori
              </h3>
              <CategoryPieChart data={categories} />
            </div>

            {/* TABLE */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-base sm:text-lg font-semibold">
                  Detail Kategori
                </h3>
              </div>

              <div className="overflow-x-auto">
                <CategoryTable data={categories} />
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  } catch (error) {
    console.error("Dashboard Error:", error);
    return (
      <EmptyState message="Gagal memuat data. Silakan coba lagi nanti." />
    );
  }
}
