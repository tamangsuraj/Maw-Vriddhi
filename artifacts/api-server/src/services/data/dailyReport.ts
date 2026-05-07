import { readWorkbookCached } from "../excel/workbookCache";
import { sheetToMatrix, normalizeText, toNumber } from "../excel/sheet";

export type DailyReportPoint = {
  dayLabel: string;
  dayNumber: number | null;
  bookingBox: number | null;
  bookingVigo: number | null;
  bookingTotal: number | null;
  retailBox: number | null;
  retailVigo: number | null;
  retailTotal: number | null;
};

export type DailyReportDealerRow = {
  dayLabel: string;
  dealer: string;
  bookingBox: number | null;
  bookingVigo: number | null;
  bookingTotal: number | null;
  retailBox: number | null;
  retailVigo: number | null;
  retailTotal: number | null;
};

export type DailyReportSummary = {
  fileName: string;
  days: DailyReportPoint[];
  dealerRows: DailyReportDealerRow[];
  warnings: string[];
};

function parseDayNumber(sheetName: string) {
  const m = sheetName.match(/(\d{1,2})/);
  return m ? Number(m[1]) : null;
}

function findHeaderRowIndex(matrix: unknown[][]) {
  for (let i = 0; i < Math.min(10, matrix.length); i++) {
    const row = matrix[i] ?? [];
    const joined = row.map((c) => normalizeText(c)).join(" ").toLowerCase();
    if (joined.includes("dealer") && joined.includes("booking") && joined.includes("retail")) return i;
  }
  return -1;
}

export function parseDailyReportingWorkbook(absPath: string, fileName: string): DailyReportSummary {
  const wb = readWorkbookCached(absPath);
  const warnings: string[] = [];

  const days: DailyReportPoint[] = [];
  const dealerRows: DailyReportDealerRow[] = [];

  for (const sheetName of wb.SheetNames) {
    const ws = wb.Sheets[sheetName];
    if (!ws) continue;
    const matrix = sheetToMatrix(ws) as unknown[][];
    if (!matrix.length) continue;

    const headerIdx = findHeaderRowIndex(matrix);
    if (headerIdx < 0) {
      warnings.push(`Could not detect header in sheet "${sheetName}"`);
      continue;
    }

    // Expected:
    // header row: [S.N, Dealer, Booking, '', '', Retail, '', '']
    // sub-header row: ['', '', Nammi Box, Nammi Vigo, Total, Nammi Box, Nammi Vigo, Total]
    const subHeader = matrix[headerIdx + 1] ?? [];
    const cols = subHeader.map((c) => normalizeText(c).toLowerCase());

    const idx = (needle: RegExp) => cols.findIndex((c) => needle.test(c));

    const bookingBoxIdx = idx(/nammi box/);
    const bookingVigoIdx = cols.findIndex((c, i) => i > bookingBoxIdx && /nammi vigo/.test(c));
    const bookingTotalIdx = cols.findIndex((c, i) => i > bookingVigoIdx && /^total$/.test(c));

    const retailBoxIdx = cols.findIndex((c, i) => i > bookingTotalIdx && /nammi box/.test(c));
    const retailVigoIdx = cols.findIndex((c, i) => i > retailBoxIdx && /nammi vigo/.test(c));
    const retailTotalIdx = cols.findIndex((c, i) => i > retailVigoIdx && /^total$/.test(c));

    if ([bookingBoxIdx, bookingVigoIdx, bookingTotalIdx, retailBoxIdx, retailVigoIdx, retailTotalIdx].some((v) => v < 0)) {
      warnings.push(`Missing expected columns in sheet "${sheetName}"`);
      continue;
    }

    const dataStart = headerIdx + 2;
    for (let r = dataStart; r < matrix.length; r++) {
      const row = matrix[r] ?? [];
      const dealer = normalizeText(row[1]);
      if (!dealer) continue;
      if (dealer.toLowerCase() === "total") continue;

      dealerRows.push({
        dayLabel: sheetName,
        dealer,
        bookingBox: toNumber(row[bookingBoxIdx]),
        bookingVigo: toNumber(row[bookingVigoIdx]),
        bookingTotal: toNumber(row[bookingTotalIdx]),
        retailBox: toNumber(row[retailBoxIdx]),
        retailVigo: toNumber(row[retailVigoIdx]),
        retailTotal: toNumber(row[retailTotalIdx]),
      });
    }

    const day = sheetName;
    const dayNumber = parseDayNumber(sheetName);
    const rowsForDay = dealerRows.filter((d) => d.dayLabel === sheetName);
    const sum = (vals: (number | null)[]) => {
      const v = vals.filter((n): n is number => typeof n === "number" && Number.isFinite(n));
      return v.length ? v.reduce((a, b) => a + b, 0) : null;
    };

    days.push({
      dayLabel: day,
      dayNumber,
      bookingBox: sum(rowsForDay.map((d) => d.bookingBox)),
      bookingVigo: sum(rowsForDay.map((d) => d.bookingVigo)),
      bookingTotal: sum(rowsForDay.map((d) => d.bookingTotal)),
      retailBox: sum(rowsForDay.map((d) => d.retailBox)),
      retailVigo: sum(rowsForDay.map((d) => d.retailVigo)),
      retailTotal: sum(rowsForDay.map((d) => d.retailTotal)),
    });
  }

  days.sort((a, b) => (a.dayNumber ?? 999) - (b.dayNumber ?? 999));

  return { fileName, days, dealerRows, warnings };
}

