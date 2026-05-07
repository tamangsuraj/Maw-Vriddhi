import path from "path";
import { readWorkbookCached } from "../excel/workbookCache";
import { sheetToMatrix, normalizeText, toNumber } from "../excel/sheet";

export type MonthPerformanceProduct = "nammi" | "vigo" | "seres";

export type MonthPerformanceDailyPoint = {
  day: number;
  enquiries: number | null;
  bookings: number | null;
  retail: number | null;
};

export type MonthPerformanceDealerTotals = {
  dealer: string;
  enquiries: number | null;
  testDrives: number | null;
  monthBooking: number | null;
  fullBooking: number | null;
  retail: number | null;
  retailByVariant?: Record<string, number | null>;
};

export type MonthPerformanceSummary = {
  monthLabel: string;
  product: MonthPerformanceProduct;
  dailyTrend: MonthPerformanceDailyPoint[];
  perDealerDailyTrend: Record<string, MonthPerformanceDailyPoint[]>;
  dealerTotals: MonthPerformanceDealerTotals[];
  totals: {
    enquiries: number | null;
    testDrives: number | null;
    monthBooking: number | null;
    fullBooking: number | null;
    retail: number | null;
  };
  warnings: string[];
};

function sum(nums: (number | null)[]) {
  const valid = nums.filter((n): n is number => typeof n === "number" && Number.isFinite(n));
  if (valid.length === 0) return null;
  return valid.reduce((a, b) => a + b, 0);
}

function normalizeDealerSheetName(sheetName: string) {
  const t = normalizeText(sheetName);
  if (!t) return "Unknown";
  // Skip known non-dealer sheets.
  if (/daily report/i.test(t)) return null;
  if (/absolute/i.test(t)) return null;
  return t;
}

function parseDealerDailySheet(matrix: unknown[][]) {
  if (matrix.length < 5) return null;
  const header = (matrix[0] ?? []).map((v) => v);
  const dayCols: { col: number; day: number }[] = [];
  for (let c = 0; c < header.length; c++) {
    const n = toNumber(header[c]);
    if (typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 32) {
      dayCols.push({ col: c, day: n });
    }
  }
  if (dayCols.length === 0) return null;

  const findRowBySecondCol = (needle: RegExp) => {
    for (const row of matrix) {
      const label = normalizeText(row?.[1]);
      if (needle.test(label)) return row;
    }
    return null;
  };

  const enquiriesRow = findRowBySecondCol(/^total enquiry$/i);
  const bookingRow = findRowBySecondCol(/^(today booking|month booking)$/i);
  const retailRow = findRowBySecondCol(/^retail$/i);

  const daily: MonthPerformanceDailyPoint[] = dayCols
    .sort((a, b) => a.day - b.day)
    .map(({ col, day }) => ({
      day,
      enquiries: enquiriesRow ? toNumber(enquiriesRow[col]) : null,
      bookings: bookingRow ? toNumber(bookingRow[col]) : null,
      retail: retailRow ? toNumber(retailRow[col]) : null,
    }));

  return { daily };
}

function findSummarySheetName(sheetNames: string[]) {
  const hit =
    sheetNames.find((s) => /daily report/i.test(s)) ??
    sheetNames.find((s) => /till the date/i.test(s));
  return hit ?? null;
}

function parseTillDateSummary(matrix: unknown[][]) {
  // Expect structure like:
  // Row 1: Stage, '', MAW, Carina..., TOTAL
  // Then rows with labels in col 1.
  const dealerHeaderRow = matrix.find((r) => normalizeText(r?.[0]).toLowerCase() === "stage");
  if (!dealerHeaderRow) return null;

  const dealerCols: { dealer: string; col: number }[] = [];
  for (let c = 2; c < dealerHeaderRow.length; c++) {
    const d = normalizeText(dealerHeaderRow[c]);
    if (!d) continue;
    if (d.toUpperCase() === "TOTAL") continue;
    dealerCols.push({ dealer: d, col: c });
  }

  const totalsCol = dealerHeaderRow.findIndex((v) => normalizeText(v).toUpperCase() === "TOTAL");

  const findRow = (label: RegExp) =>
    matrix.find((r) => label.test(normalizeText(r?.[1])) || label.test(normalizeText(r?.[0])));

  const totalEnquiryRow = findRow(/^total enquiry$/i);
  const totalTestDriveRow = findRow(/^total testdrive$/i);
  const monthBookingRow = findRow(/^month booking$/i);
  const fullBookingRow = findRow(/^full booking$/i);

  // Retail row in this summary sheet appears as ["Retail","Retail", ...]
  const retailRow =
    matrix.find((r) => normalizeText(r?.[0]).toLowerCase() === "retail" && normalizeText(r?.[1]).toLowerCase() === "retail") ??
    findRow(/^retail$/i);

  // Variant breakdown rows: ["Retail","E2", ...], ["","E3", ...]
  const variantRows = matrix.filter((r) => {
    const a = normalizeText(r?.[0]).toLowerCase();
    const b = normalizeText(r?.[1]);
    return (a === "retail" || a === "") && b && /^e\d/i.test(b);
  });

  const dealerTotals: MonthPerformanceDealerTotals[] = dealerCols.map(({ dealer, col }) => {
    const retailByVariant: Record<string, number | null> = {};
    for (const vr of variantRows) {
      const v = normalizeText(vr?.[1]);
      retailByVariant[v] = toNumber(vr?.[col]);
    }
    return {
      dealer,
      enquiries: totalEnquiryRow ? toNumber(totalEnquiryRow[col]) : null,
      testDrives: totalTestDriveRow ? toNumber(totalTestDriveRow[col]) : null,
      monthBooking: monthBookingRow ? toNumber(monthBookingRow[col]) : null,
      fullBooking: fullBookingRow ? toNumber(fullBookingRow[col]) : null,
      retail: retailRow ? toNumber(retailRow[col]) : null,
      retailByVariant: Object.keys(retailByVariant).length ? retailByVariant : undefined,
    };
  });

  const totals = {
    enquiries: totalEnquiryRow && totalsCol >= 0 ? toNumber(totalEnquiryRow[totalsCol]) : sum(dealerTotals.map((d) => d.enquiries)),
    testDrives:
      totalTestDriveRow && totalsCol >= 0 ? toNumber(totalTestDriveRow[totalsCol]) : sum(dealerTotals.map((d) => d.testDrives)),
    monthBooking:
      monthBookingRow && totalsCol >= 0 ? toNumber(monthBookingRow[totalsCol]) : sum(dealerTotals.map((d) => d.monthBooking)),
    fullBooking:
      fullBookingRow && totalsCol >= 0 ? toNumber(fullBookingRow[totalsCol]) : sum(dealerTotals.map((d) => d.fullBooking)),
    retail: retailRow && totalsCol >= 0 ? toNumber(retailRow[totalsCol]) : sum(dealerTotals.map((d) => d.retail)),
  };

  return { dealerTotals, totals };
}

export function buildMonthPerformanceFromWorkbook(params: {
  absPath: string;
  fileName: string;
  product: MonthPerformanceProduct;
}) {
  const wb = readWorkbookCached(params.absPath);
  const warnings: string[] = [];
  const monthLabel = params.fileName.replace(/\.(xlsx|xls)$/i, "");

  // Daily trend from per-dealer sheets: sum Total Enquiry / Today Booking / Retail by day.
  const perDealerDaily: MonthPerformanceDailyPoint[][] = [];
  const perDealerDailyTrend: Record<string, MonthPerformanceDailyPoint[]> = {};
  for (const s of wb.SheetNames) {
    const dealerName = normalizeDealerSheetName(s);
    if (!dealerName) continue;
    const ws = wb.Sheets[s];
    if (!ws) continue;
    const matrix = sheetToMatrix(ws);
    const parsed = parseDealerDailySheet(matrix as unknown[][]);
    if (parsed?.daily?.length) {
      perDealerDaily.push(parsed.daily);
      perDealerDailyTrend[dealerName] = parsed.daily;
    }
  }

  const maxDays = Math.max(0, ...perDealerDaily.map((d) => d.length));
  const dailyTrend: MonthPerformanceDailyPoint[] = [];
  for (let i = 0; i < maxDays; i++) {
    const day = perDealerDaily.find((d) => d[i])?.[i]?.day ?? i + 1;
    dailyTrend.push({
      day,
      enquiries: sum(perDealerDaily.map((d) => d[i]?.enquiries ?? null)),
      bookings: sum(perDealerDaily.map((d) => d[i]?.bookings ?? null)),
      retail: sum(perDealerDaily.map((d) => d[i]?.retail ?? null)),
    });
  }

  const summarySheetName = findSummarySheetName(wb.SheetNames);
  let dealerTotals: MonthPerformanceDealerTotals[] = [];
  let totals: MonthPerformanceSummary["totals"] = {
    enquiries: null,
    testDrives: null,
    monthBooking: null,
    fullBooking: null,
    retail: null,
  };

  if (summarySheetName) {
    const ws = wb.Sheets[summarySheetName];
    if (ws) {
      const matrix = sheetToMatrix(ws) as unknown[][];
      const parsed = parseTillDateSummary(matrix);
      if (parsed) {
        dealerTotals = parsed.dealerTotals;
        totals = parsed.totals;
      } else {
        warnings.push(`Could not parse consolidated summary sheet: ${summarySheetName}`);
      }
    }
  } else {
    warnings.push("No consolidated daily report sheet detected; using only day-wise sums.");
  }

  return {
    monthLabel,
    product: params.product,
    dailyTrend,
    perDealerDailyTrend,
    dealerTotals,
    totals,
    warnings,
  } satisfies MonthPerformanceSummary;
}

export function detectMonthProductFromFilename(fileName: string): MonthPerformanceProduct | null {
  const lower = path.basename(fileName).toLowerCase();
  if (lower.includes("seres")) return "seres";
  if (lower.includes("vigo")) return "vigo";
  if (lower.includes("nammi")) return "nammi";
  return null;
}

