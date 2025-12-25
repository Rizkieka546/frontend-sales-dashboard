// Mock sales data for the dashboard

export interface SalesRecord {
  id: string;
  date: string;
  amount: number;
  category: string;
}

export const salesData: SalesRecord[] = [
  { id: "1", date: "2024-01-01", amount: 12500, category: "Electronics" },
  { id: "2", date: "2024-01-05", amount: 8300, category: "Clothing" },
  { id: "3", date: "2024-01-10", amount: 15200, category: "Electronics" },
  { id: "4", date: "2024-01-15", amount: 6800, category: "Home & Garden" },
  { id: "5", date: "2024-01-20", amount: 9400, category: "Sports" },
  { id: "6", date: "2024-01-25", amount: 11000, category: "Electronics" },
  { id: "7", date: "2024-02-01", amount: 7200, category: "Clothing" },
  { id: "8", date: "2024-02-05", amount: 13800, category: "Electronics" },
  { id: "9", date: "2024-02-10", amount: 5600, category: "Books" },
  { id: "10", date: "2024-02-15", amount: 16500, category: "Electronics" },
  { id: "11", date: "2024-02-20", amount: 8900, category: "Home & Garden" },
  { id: "12", date: "2024-02-25", amount: 10200, category: "Sports" },
  { id: "13", date: "2024-03-01", amount: 14300, category: "Electronics" },
  { id: "14", date: "2024-03-05", amount: 7800, category: "Clothing" },
  { id: "15", date: "2024-03-10", amount: 18200, category: "Electronics" },
  { id: "16", date: "2024-03-15", amount: 6200, category: "Books" },
  { id: "17", date: "2024-03-20", amount: 11500, category: "Home & Garden" },
  { id: "18", date: "2024-03-25", amount: 9800, category: "Sports" },
  { id: "19", date: "2024-04-01", amount: 15800, category: "Electronics" },
  { id: "20", date: "2024-04-05", amount: 8500, category: "Clothing" },
];

export const getDashboardStats = () => {
  const totalRecords = salesData.length;
  const totalRevenue = salesData.reduce((sum, record) => sum + record.amount, 0);
  const averageRevenue = Math.round(totalRevenue / totalRecords);
  
  // Mock growth calculation (comparing to "last month")
  const growthPercentage = 12.5; // Positive growth

  return {
    totalRecords,
    totalRevenue,
    averageRevenue,
    growthPercentage,
  };
};

export const getSalesOverTime = () => {
  const aggregated: { [key: string]: number } = {};
  
  salesData.forEach((record) => {
    const monthYear = new Date(record.date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
    aggregated[monthYear] = (aggregated[monthYear] || 0) + record.amount;
  });

  return Object.entries(aggregated).map(([date, amount]) => ({
    date,
    amount,
  }));
};

export const getCategoryBreakdown = () => {
  const aggregated: { [key: string]: number } = {};
  
  salesData.forEach((record) => {
    aggregated[record.category] = (aggregated[record.category] || 0) + record.amount;
  });

  return Object.entries(aggregated).map(([category, amount]) => ({
    category,
    amount,
  }));
};
