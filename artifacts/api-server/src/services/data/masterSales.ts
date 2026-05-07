import xlsx from "xlsx";
import { readWorkbookCached } from "../excel/workbookCache";
import { sheetToMatrix, normalizeText, toNumber } from "../excel/sheet";

export type MasterSalesDealerModelMonth = {
  dealer: string;
  model: string;
  month: string;
  target: number | null;
  achievement: number | null;
};

export type MasterSalesSummary = {
  months: string[];
  totalAchievement: number | null;
  totalTarget: number | null;
  byMonth: { month: string; target: number | null; achievement: number | null }[];
  byModel: { model: string; target: number | null; achievement: number | null }[];
  byDealer: { dealer: string; target: number | null; achievement: number | null }[];
  rawRows: number;
  warnings: string[];
};

const MONTHS = [
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mangsir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra",
  "Baisakh",
  "Jestha",
  "Ashar",
];

function normalizeMonth(m: string) {
  const t = normalizeText(m).replace(/\s+/g, " ");
  const hit = MONTHS.find((x) => x.toLowerCase() === t.toLowerCase());
  if (hit) return hit;
  if (/mangshir/i.test(t)) return "Mangsir";
  if (/asoj/i.test(t)) return "Ashwin";
  if (/paush/i.test(t)) return "Poush";
  if (/sharawan/i.test(t)) return "Shrawan";
  return t;
}

export function parseMasterSalesDealerMonthTable(
  absPath: string,
  sheetName = "ABP Trg. vs ach. Dealerwisemont",
): MasterSalesDealerModelMonth[] {
  const wb = readWorkbookCached(absPath);
  const ws = wb.Sheets[sheetName];
  if (!ws) return [];

  const rows = sheetToMatrix(ws).map((r) => r.map((c) => (c === null ? "" : c)));
  if (rows.length < 4) return [];

  // header row 1: [Showroom/Dealer, Model, Shrawan, '', Bhadra, '', ...]
  const monthHeader = rows[1] ?? [];
  const subHeader = rows[2] ?? [];

  const monthCols: { month: string; targetCol: number; achCol: number }[] = [];
  for (let c = 0; c < monthHeader.length; c++) {
    const name = normalizeText(monthHeader[c]);
    if (!name || name.toLowerCase() === "showroom/dealer" || name.toLowerCase() === "model") continue;
    const month = normalizeMonth(name);
    // Expect next two columns are Target/Ach. according to subHeader row.
    const targetCol = c;
    const achCol = c + 1;
    const targetLabel = normalizeText(subHeader[targetCol]).toLowerCase();
    const achLabel = normalizeText(subHeader[achCol]).toLowerCase();
    if (targetLabel.includes("target") && (achLabel.includes("ach") || achLabel.includes("ach."))) {
      monthCols.push({ month, targetCol, achCol });
      c++; // skip the ach column
    }
  }

  const out: MasterSalesDealerModelMonth[] = [];
  let currentDealer = "";
  for (let r = 3; r < rows.length; r++) {
    const row = rows[r] ?? [];
    const dealerCell = normalizeText(row[0]);
    const modelCell = normalizeText(row[1]);
    if (!dealerCell && !modelCell) continue;

    if (dealerCell) currentDealer = dealerCell;
    const dealer = currentDealer || dealerCell || "Unknown";
    const model = modelCell || "Unknown";

    for (const { month, targetCol, achCol } of monthCols) {
      out.push({
        dealer,
        model,
        month,
        target: toNumber(row[targetCol]),
        achievement: toNumber(row[achCol]),
      });
    }
  }

  return out;
}

function sum(nums: (number | null)[]) {
  const valid = nums.filter((n): n is number => typeof n === "number" && Number.isFinite(n));
  if (valid.length === 0) return null;
  return valid.reduce((a, b) => a + b, 0);
}

export function buildMasterSalesSummary(rows: MasterSalesDealerModelMonth[]): MasterSalesSummary {
  const warnings: string[] = [];
  const months = Array.from(new Set(rows.map((r) => r.month))).sort(
    (a, b) => MONTHS.indexOf(a) - MONTHS.indexOf(b),
  );

  const totalAchievement = sum(rows.map((r) => r.achievement));
  const totalTarget = sum(rows.map((r) => r.target));

  const byMonth = months.map((month) => {
    const rr = rows.filter((r) => r.month === month);
    return { month, target: sum(rr.map((x) => x.target)), achievement: sum(rr.map((x) => x.achievement)) };
  });

  const models = Array.from(new Set(rows.map((r) => r.model))).sort((a, b) => a.localeCompare(b));
  const byModel = models.map((model) => {
    const rr = rows.filter((r) => r.model === model);
    return { model, target: sum(rr.map((x) => x.target)), achievement: sum(rr.map((x) => x.achievement)) };
  });

  const dealers = Array.from(new Set(rows.map((r) => r.dealer))).sort((a, b) => a.localeCompare(b));
  const byDealer = dealers.map((dealer) => {
    const rr = rows.filter((r) => r.dealer === dealer);
    return { dealer, target: sum(rr.map((x) => x.target)), achievement: sum(rr.map((x) => x.achievement)) };
  });

  if (rows.length === 0) warnings.push("No rows parsed from master sales sheet.");

  return { months, totalAchievement, totalTarget, byMonth, byModel, byDealer, rawRows: rows.length, warnings };
}

