import {
  Database,
  DollarSign,
  BarChart3,
  TrendingUp,
} from "lucide-react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import SalesLineChart from "@/components/dashboard/SalesLineChart";
import CategoryPieChart from "@/components/dashboard/CategoryPieChart";
import CategoryTable from "@/components/dashboard/CategoryTable";
import EmptyState from "@/components/dashboard/EmptyState";

import {
  fetchSummary,
  fetchTimeSeries,
  fetchCategory,
} from "@/lib/api";

export default async function DashboardPage() {
  try {
    const [summary, timeSeries, categories] = await Promise.all([
      fetchSummary(),
      fetchTimeSeries(),
      fetchCategory(),
    ]);

    if (!summary || timeSeries.length === 0) {
      return <EmptyState />;
    }

    return (
      <div className="min-h-screen bg-white dark:bg-slate-900">
        <div className="container px-8 py-8 space-y-8">
          <DashboardHeader />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Total Records"
              value={summary.total_records}
              icon={Database}
              accentColor="primary"
            />

            <StatCard
              label="Total Revenue"
              value={`$${summary.total_amount}`}
              icon={DollarSign}
              accentColor="success"
            />

            <StatCard
              label="Average Revenue"
              value={`$${summary.average_amount}`}
              icon={BarChart3}
              accentColor="info"
            />

            <StatCard
              label="Growth"
              value={`${summary.growth_percentage}%`}
              icon={TrendingUp}
              trend={summary.growth_percentage}
              accentColor="warning"
            />
          </div>

          <SalesLineChart data={timeSeries} />

          <div className="grid gap-6 lg:grid-cols-2">
            <CategoryPieChart data={categories} />
            <CategoryTable data={categories} />
          </div>
        </div>
      </div>
    );
  } catch {
    return <EmptyState />;
  }
}
