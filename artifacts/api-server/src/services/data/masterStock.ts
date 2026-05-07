import { readWorkbookCached } from "../excel/workbookCache";
import { sheetToMatrix, normalizeText, toDate } from "../excel/sheet";

export type StockItem = {
  brand: "NAMMI" | "SERES";
  model: string | null;
  variant: string | null;
  color: string | null;
  vehicleStatus: string | null;
  stockLocation: string | null;
  retailOrDealer: string | null;
  invoiceDate: Date | null;
};

export type MasterStockSummary = {
  totalVehicles: number;
  inStockVehicles: number;
  byBrand: { brand: "NAMMI" | "SERES"; total: number; inStock: number }[];
  byModel: { brand: "NAMMI" | "SERES"; model: string; total: number; inStock: number }[];
  lowStockAlerts: { brand: "NAMMI" | "SERES"; model: string; inStock: number }[];
  warnings: string[];
  rawRows: number;
};

function normalizeBrandSheet(sheetName: string): "NAMMI" | "SERES" | null {
  const s = sheetName.toLowerCase();
  if (s === "nammi" || s.includes("nammi ")) return "NAMMI";
  if (s === "seres" || s.includes("seres ")) return "SERES";
  return null;
}

function normalizeStatus(v: string) {
  const t = normalizeText(v).toLowerCase();
  if (!t) return "";
  if (t.includes("instock")) return "instock";
  if (t.includes("in stock")) return "instock";
  if (t.includes("delivered")) return "delivered";
  if (t.includes("corporate")) return "corporate";
  if (t.includes("cannabalize") || t.includes("cannibalize")) return "cannibalize";
  return t;
}

function normalizeStatusLabel(v: string | null | undefined) {
  const k = normalizeStatus(v ?? "");
  if (!k) return "unknown";
  if (k === "instock") return "In Stock";
  if (k === "delivered") return "Delivered";
  if (k === "corporate") return "Corporate";
  if (k === "cannibalize") return "Cannibalize";
  return k.replace(/\b\w/g, (m) => m.toUpperCase());
}

export function parseMasterStock(absPath: string): StockItem[] {
  const wb = readWorkbookCached(absPath);
  const out: StockItem[] = [];

  for (const sheetName of wb.SheetNames) {
    const brand = normalizeBrandSheet(sheetName);
    if (!brand) continue;
    const ws = wb.Sheets[sheetName];
    if (!ws) continue;

    const matrix = sheetToMatrix(ws) as unknown[][];
    if (matrix.length < 2) continue;
    const headers = (matrix[0] ?? []).map((h) => normalizeText(h).toLowerCase());

    const idx = (patterns: RegExp[]) =>
      headers.findIndex((h) => patterns.some((p) => p.test(h)));

    const modelIdx = idx([/^model\b/]);
    const variantIdx = idx([/^variant\b/]);
    const colorIdx = idx([/^color\b/, /^colour\b/]);
    const statusIdx = idx([/vehicle status/]);
    const locationIdx = idx([/stock location/]);
    const rdIdx = idx([/retail\/dealer/, /retail\/ dealer/, /^retail$/]);
    const invoiceIdx = idx([/invoice date/]);

    for (let r = 1; r < matrix.length; r++) {
      const row = matrix[r] ?? [];
      const model = modelIdx >= 0 ? normalizeText(row[modelIdx]) : "";
      const variant = variantIdx >= 0 ? normalizeText(row[variantIdx]) : "";
      const status = statusIdx >= 0 ? normalizeText(row[statusIdx]) : "";

      if (!model && !variant && !status) continue;

      out.push({
        brand,
        model: model || null,
        variant: variant || null,
        color: colorIdx >= 0 ? normalizeText(row[colorIdx]) || null : null,
        vehicleStatus: status || null,
        stockLocation: locationIdx >= 0 ? normalizeText(row[locationIdx]) || null : null,
        retailOrDealer: rdIdx >= 0 ? normalizeText(row[rdIdx]) || null : null,
        invoiceDate: invoiceIdx >= 0 ? toDate(row[invoiceIdx]) : null,
      });
    }
  }

  return out;
}

export function buildMasterStockSummary(items: StockItem[]): MasterStockSummary {
  const warnings: string[] = [];
  const totalVehicles = items.length;
  const inStockVehicles = items.filter((i) => normalizeStatus(i.vehicleStatus ?? "") === "instock").length;

  const byBrand = (["NAMMI", "SERES"] as const).map((brand) => {
    const ii = items.filter((i) => i.brand === brand);
    const inStock = ii.filter((i) => normalizeStatus(i.vehicleStatus ?? "") === "instock").length;
    return { brand, total: ii.length, inStock };
  });

  const modelKey = (i: StockItem) => `${i.brand}__${normalizeText(i.model ?? "") || "Unknown"}`;
  const modelMap = new Map<string, { brand: "NAMMI" | "SERES"; model: string; total: number; inStock: number }>();
  for (const i of items) {
    const model = normalizeText(i.model ?? "") || "Unknown";
    const key = modelKey(i);
    const existing = modelMap.get(key) ?? { brand: i.brand, model, total: 0, inStock: 0 };
    existing.total += 1;
    if (normalizeStatus(i.vehicleStatus ?? "") === "instock") existing.inStock += 1;
    modelMap.set(key, existing);
  }
  const byModel = Array.from(modelMap.values()).sort((a, b) => b.inStock - a.inStock);

  const lowStockAlerts = byModel
    .filter((m) => m.inStock > 0 && m.inStock <= 5)
    .sort((a, b) => a.inStock - b.inStock);

  if (items.length === 0) warnings.push("No rows parsed from master stock workbook.");

  return { totalVehicles, inStockVehicles, byBrand, byModel, lowStockAlerts, warnings, rawRows: items.length };
}

export type MasterStockInsights = {
  totalVehicles: number;
  inStockVehicles: number;
  inStockRate: number | null;
  distinctModels: number;
  distinctLocations: number;
  missingInvoiceDate: number;
  oldestInvoiceDate: string | null;
  ageDays: {
    average: number | null;
    p90: number | null;
  };
  byStatus: { status: string; total: number; inStock: number }[];
  byBrandStatus: { brand: "NAMMI" | "SERES"; status: string; total: number; inStock: number }[];
  byLocation: { location: string; total: number; inStock: number }[];
  ageingBuckets: { bucket: "0-30" | "31-60" | "61-90" | "90+"; inStock: number }[];
  topAgedModels: { brand: "NAMMI" | "SERES"; model: string; inStock: number; avgAgeDays: number | null }[];
  warnings: string[];
  rawRows: number;
};

function quantile(sorted: number[], q: number) {
  if (sorted.length === 0) return null;
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  const a = sorted[base] ?? null;
  const b = sorted[base + 1] ?? null;
  if (a === null) return null;
  if (b === null) return a;
  return a + rest * (b - a);
}

export function buildMasterStockInsights(items: StockItem[], now = new Date()): MasterStockInsights {
  const warnings: string[] = [];
  const totalVehicles = items.length;
  const inStockItems = items.filter((i) => normalizeStatus(i.vehicleStatus ?? "") === "instock");
  const inStockVehicles = inStockItems.length;
  const inStockRate = totalVehicles > 0 ? inStockVehicles / totalVehicles : null;

  const distinctModels = new Set(items.map((i) => `${i.brand}__${normalizeText(i.model ?? "") || "Unknown"}`)).size;
  const distinctLocations = new Set(items.map((i) => normalizeText(i.stockLocation ?? "")).filter(Boolean)).size;
  const missingInvoiceDate = inStockItems.filter((i) => !i.invoiceDate).length;

  const inStockAges: number[] = [];
  let oldest: Date | null = null;
  for (const i of inStockItems) {
    const d = i.invoiceDate;
    if (!d) continue;
    const ageDays = Math.max(0, Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)));
    inStockAges.push(ageDays);
    if (!oldest || d < oldest) oldest = d;
  }
  inStockAges.sort((a, b) => a - b);
  const ageDaysAvg = inStockAges.length ? Math.round(inStockAges.reduce((a, b) => a + b, 0) / inStockAges.length) : null;
  const ageDaysP90 = inStockAges.length ? Math.round((quantile(inStockAges, 0.9) ?? 0) as number) : null;

  const statusMap = new Map<string, { status: string; total: number; inStock: number }>();
  const brandStatusMap = new Map<string, { brand: "NAMMI" | "SERES"; status: string; total: number; inStock: number }>();
  const locMap = new Map<string, { location: string; total: number; inStock: number }>();

  for (const i of items) {
    const status = normalizeStatusLabel(i.vehicleStatus);
    const isInStock = normalizeStatus(i.vehicleStatus ?? "") === "instock";

    const s = statusMap.get(status) ?? { status, total: 0, inStock: 0 };
    s.total += 1;
    if (isInStock) s.inStock += 1;
    statusMap.set(status, s);

    const bsKey = `${i.brand}__${status}`;
    const bs = brandStatusMap.get(bsKey) ?? { brand: i.brand, status, total: 0, inStock: 0 };
    bs.total += 1;
    if (isInStock) bs.inStock += 1;
    brandStatusMap.set(bsKey, bs);

    const loc = normalizeText(i.stockLocation ?? "") || "Unknown";
    const l = locMap.get(loc) ?? { location: loc, total: 0, inStock: 0 };
    l.total += 1;
    if (isInStock) l.inStock += 1;
    locMap.set(loc, l);
  }

  const byStatus = Array.from(statusMap.values()).sort((a, b) => b.inStock - a.inStock);
  const byBrandStatus = Array.from(brandStatusMap.values()).sort((a, b) => b.inStock - a.inStock);
  const byLocation = Array.from(locMap.values())
    .sort((a, b) => b.inStock - a.inStock)
    .slice(0, 12);

  const bucketCounts: Record<"0-30" | "31-60" | "61-90" | "90+", number> = {
    "0-30": 0,
    "31-60": 0,
    "61-90": 0,
    "90+": 0,
  };
  for (const i of inStockItems) {
    const d = i.invoiceDate;
    if (!d) continue;
    const ageDays = Math.max(0, Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)));
    if (ageDays <= 30) bucketCounts["0-30"] += 1;
    else if (ageDays <= 60) bucketCounts["31-60"] += 1;
    else if (ageDays <= 90) bucketCounts["61-90"] += 1;
    else bucketCounts["90+"] += 1;
  }
  const ageingBuckets = (Object.keys(bucketCounts) as (keyof typeof bucketCounts)[]).map((bucket) => ({
    bucket,
    inStock: bucketCounts[bucket],
  }));

  const modelAgeMap = new Map<string, { brand: "NAMMI" | "SERES"; model: string; inStock: number; ages: number[] }>();
  for (const i of inStockItems) {
    const model = normalizeText(i.model ?? "") || "Unknown";
    const key = `${i.brand}__${model}`;
    const entry = modelAgeMap.get(key) ?? { brand: i.brand, model, inStock: 0, ages: [] };
    entry.inStock += 1;
    if (i.invoiceDate) {
      const ageDays = Math.max(0, Math.floor((now.getTime() - i.invoiceDate.getTime()) / (1000 * 60 * 60 * 24)));
      entry.ages.push(ageDays);
    }
    modelAgeMap.set(key, entry);
  }
  const topAgedModels = Array.from(modelAgeMap.values())
    .map((m) => ({
      brand: m.brand,
      model: m.model,
      inStock: m.inStock,
      avgAgeDays: m.ages.length ? Math.round(m.ages.reduce((a, b) => a + b, 0) / m.ages.length) : null,
    }))
    .filter((m) => m.inStock > 0)
    .sort((a, b) => (b.avgAgeDays ?? -1) - (a.avgAgeDays ?? -1))
    .slice(0, 10);

  if (items.length === 0) warnings.push("No rows parsed from master stock workbook.");
  if (inStockItems.length > 0 && inStockItems.every((i) => !i.invoiceDate)) {
    warnings.push("Invoice dates were not detected for in-stock rows; ageing analysis is limited.");
  }

  return {
    totalVehicles,
    inStockVehicles,
    inStockRate,
    distinctModels,
    distinctLocations,
    missingInvoiceDate,
    oldestInvoiceDate: oldest ? oldest.toISOString() : null,
    ageDays: { average: ageDaysAvg, p90: ageDaysP90 },
    byStatus,
    byBrandStatus,
    byLocation,
    ageingBuckets,
    topAgedModels,
    warnings,
    rawRows: items.length,
  };
}

