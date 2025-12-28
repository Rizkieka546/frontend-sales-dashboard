const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

export async function fetchSummary() {
  const res = await fetch(`${API_BASE_URL}/metrics/summary`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch summary");
  }

  return res.json();
}

export async function fetchDailyTimeSeries() {
  const res = await fetch(`${API_BASE_URL}/metrics/timeseries/daily`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch daily timeseries");
  }

  return res.json();
}

export async function fetchMonthlyTimeSeries() {
  const res = await fetch(`${API_BASE_URL}/metrics/timeseries/monthly`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch monthly timeseries");
  }

  return res.json();
}
export async function fetchCategory() {
  const res = await fetch(`${API_BASE_URL}/metrics/category`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch category");
  }

  return res.json();
}
