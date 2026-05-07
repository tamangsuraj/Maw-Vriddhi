export type DataFileMeta = {
  fileName: string;
  kind: "master-sales" | "master-stock" | "pipeline" | "month-performance";
  month?: string;
  nepaliYear?: string;
  product?: "nammi" | "vigo" | "seres";
  mtimeMs: number;
  size: number;
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  return (await res.json()) as T;
}

export function getDataFiles() {
  return fetchJson<{ files: DataFileMeta[] }>("/api/data/files");
}

export type MonthPerformanceSummary = {
  fileName: string;
  monthLabel: string;
  product: "nammi" | "vigo" | "seres";
  dailyTrend: { day: number; enquiries: number | null; bookings: number | null; retail: number | null }[];
  perDealerDailyTrend: Record<string, { day: number; enquiries: number | null; bookings: number | null; retail: number | null }[]>;
  dealerTotals: {
    dealer: string;
    enquiries: number | null;
    testDrives: number | null;
    monthBooking: number | null;
    fullBooking: number | null;
    retail: number | null;
    retailByVariant?: Record<string, number | null>;
  }[];
  totals: {
    enquiries: number | null;
    testDrives: number | null;
    monthBooking: number | null;
    fullBooking: number | null;
    retail: number | null;
  };
  warnings: string[];
};

export function getMonthPerformanceSummary(params: { product?: string; month?: string }) {
  const qs = new URLSearchParams();
  if (params.product) qs.set("product", params.product);
  if (params.month) qs.set("month", params.month);
  return fetchJson<MonthPerformanceSummary>(`/api/month-performance/summary?${qs.toString()}`);
}

export type MasterSalesSummary = {
  fileName: string;
  months: string[];
  totalAchievement: number | null;
  totalTarget: number | null;
  byMonth: { month: string; target: number | null; achievement: number | null }[];
  byModel: { model: string; target: number | null; achievement: number | null }[];
  byDealer: { dealer: string; target: number | null; achievement: number | null }[];
  rawRows: number;
  warnings: string[];
};

export function getMasterSalesSummary(params: { month?: string; dealer?: string; model?: string; brand?: string } = {}) {
  const qs = new URLSearchParams();
  if (params.month) qs.set("month", params.month);
  if (params.dealer) qs.set("dealer", params.dealer);
  if (params.model) qs.set("model", params.model);
  if (params.brand) qs.set("brand", params.brand);
  return fetchJson<MasterSalesSummary>(`/api/master-sales/summary?${qs.toString()}`);
}

export type MasterSalesRow = {
  dealer: string;
  model: string;
  month: string;
  target: number | null;
  achievement: number | null;
};

export function getMasterSalesRows(params: { month?: string; dealer?: string; model?: string; brand?: string } = {}) {
  const qs = new URLSearchParams();
  if (params.month) qs.set("month", params.month);
  if (params.dealer) qs.set("dealer", params.dealer);
  if (params.model) qs.set("model", params.model);
  if (params.brand) qs.set("brand", params.brand);
  return fetchJson<{ fileName: string; rows: MasterSalesRow[]; truncated: boolean }>(`/api/master-sales/rows?${qs.toString()}`);
}

export type MasterStockSummary = {
  fileName: string;
  totalVehicles: number;
  inStockVehicles: number;
  byBrand: { brand: "NAMMI" | "SERES"; total: number; inStock: number }[];
  byModel: { brand: "NAMMI" | "SERES"; model: string; total: number; inStock: number }[];
  lowStockAlerts: { brand: "NAMMI" | "SERES"; model: string; inStock: number }[];
  warnings: string[];
  rawRows: number;
};

export function getMasterStockSummary() {
  return fetchJson<MasterStockSummary>("/api/master-stock/summary");
}

export type MasterStockInsights = {
  fileName: string;
  totalVehicles: number;
  inStockVehicles: number;
  inStockRate: number | null;
  distinctModels: number;
  distinctLocations: number;
  missingInvoiceDate: number;
  oldestInvoiceDate: string | null;
  ageDays: { average: number | null; p90: number | null };
  byStatus: { status: string; total: number; inStock: number }[];
  byBrandStatus: { brand: "NAMMI" | "SERES"; status: string; total: number; inStock: number }[];
  byLocation: { location: string; total: number; inStock: number }[];
  ageingBuckets: { bucket: "0-30" | "31-60" | "61-90" | "90+"; inStock: number }[];
  topAgedModels: { brand: "NAMMI" | "SERES"; model: string; inStock: number; avgAgeDays: number | null }[];
  warnings: string[];
  rawRows: number;
};

export function getMasterStockInsights() {
  return fetchJson<MasterStockInsights>("/api/master-stock/insights");
}

export type PipelineSummary = {
  fileName: string;
  totalByStage: Record<string, number>;
  byMonth: { month: string; stage: string; count: number }[];
  byModel: { model: string; stage: string; count: number }[];
  warnings: string[];
  rawRows: number;
};

export function getPipelineSummary() {
  return fetchJson<PipelineSummary>("/api/pipeline/summary").catch((err: unknown) => {
    // If the pipeline workbook is missing, the server returns 404.
    // In that case we gracefully return an empty summary instead of blowing up the UI.
    if (err instanceof Error && /404/.test(err.message)) {
      return {
        fileName: "",
        totalByStage: {},
        byMonth: [],
        byModel: [],
        warnings: ["Pipeline workbook not found; section is disabled."],
        rawRows: 0,
      } satisfies PipelineSummary;
    }
    throw err;
  });
}

export type DailyReportSummary = {
  fileName: string;
  days: {
    dayLabel: string;
    dayNumber: number | null;
    bookingBox: number | null;
    bookingVigo: number | null;
    bookingTotal: number | null;
    retailBox: number | null;
    retailVigo: number | null;
    retailTotal: number | null;
  }[];
  dealerRows: {
    dayLabel: string;
    dealer: string;
    bookingBox: number | null;
    bookingVigo: number | null;
    bookingTotal: number | null;
    retailBox: number | null;
    retailVigo: number | null;
    retailTotal: number | null;
  }[];
  warnings: string[];
};

export function getDailyReportSummary() {
  return fetchJson<DailyReportSummary>("/api/daily-report/summary");
}

