const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

export async function fetchSummary() {
  const res = await fetch(`${API_BASE_URL}/metrics/summary`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch summary");
  return res.json();
}

export async function fetchTimeSeries() {
  const res = await fetch(`${API_BASE_URL}/metrics/timeseries`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch timeseries");
  return res.json();
}

export async function fetchCategory() {
  const res = await fetch(`${API_BASE_URL}/metrics/category`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch category");
  return res.json();
}
