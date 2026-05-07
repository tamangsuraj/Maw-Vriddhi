import { readWorkbookCached } from "../excel/workbookCache";
import { sheetToMatrix, normalizeText, toDate } from "../excel/sheet";

export type PipelineStage =
  | "visitsEvents"
  | "pipeline"
  | "booking"
  | "dropouts"
  | "delivered"
  | "cancelled";

export type PipelineRow = {
  stage: PipelineStage;
  date: Date | null;
  nepaliMonth: string | null;
  enquirySource: string | null;
  representative: string | null;
  model: string | null;
  variant: string | null;
};

export type PipelineSummary = {
  totalByStage: Record<PipelineStage, number>;
  byMonth: { month: string; stage: PipelineStage; count: number }[];
  byModel: { model: string; stage: PipelineStage; count: number }[];
  warnings: string[];
  rawRows: number;
};

const SHEET_MAP: Record<string, PipelineStage> = {
  visitsevents: "visitsEvents",
  pipeline: "pipeline",
  booking: "booking",
  dropouts: "dropouts",
  delivered: "delivered",
  cancelled: "cancelled",
};

function normalizeModel(m: string) {
  const t = normalizeText(m);
  if (!t) return "";
  const u = t.toUpperCase();
  if (u === "NAMMI") return "NAMMI";
  if (u.includes("VIGO")) return "VIGO";
  if (u.includes("SERES")) return "SERES";
  return t;
}

function indexOfHeader(headers: string[], patterns: RegExp[]) {
  for (let i = 0; i < headers.length; i++) {
    const h = headers[i] ?? "";
    if (patterns.some((p) => p.test(h))) return i;
  }
  return -1;
}

export function parsePipeline(absPath: string): PipelineRow[] {
  const wb = readWorkbookCached(absPath);
  const warnings: string[] = [];

  const out: PipelineRow[] = [];

  for (const sheetName of wb.SheetNames) {
    const stage = SHEET_MAP[sheetName.toLowerCase().replace(/\s+/g, "")];
    if (!stage) continue;

    const ws = wb.Sheets[sheetName];
    if (!ws) continue;

    const matrix = sheetToMatrix(ws);
    if (matrix.length < 2) continue;

    const headerRow = matrix[0] ?? [];
    const headers = headerRow.map((h) => normalizeText(h).toLowerCase());

    const dateIdx = indexOfHeader(headers, [/^date\b/, /^entry date\b/]);
    const monthIdx = indexOfHeader(headers, [/nepali month/, /^month\b/]);
    const sourceIdx = indexOfHeader(headers, [/enquiry source/]);
    const repIdx = indexOfHeader(headers, [/representative/, /representatives/]);
    const modelIdx = indexOfHeader(headers, [/^model\b/]);
    const variantIdx = indexOfHeader(headers, [/^variant\b/]);

    for (let r = 1; r < matrix.length; r++) {
      const row = matrix[r] ?? [];
      const date = dateIdx >= 0 ? toDate(row[dateIdx]) : null;
      const nepaliMonthRaw = monthIdx >= 0 ? normalizeText(row[monthIdx]) : "";
      const nepaliMonth = nepaliMonthRaw ? nepaliMonthRaw : null;

      const enquirySourceRaw = sourceIdx >= 0 ? normalizeText(row[sourceIdx]) : "";
      const enquirySource = enquirySourceRaw ? enquirySourceRaw : null;

      const repRaw = repIdx >= 0 ? normalizeText(row[repIdx]) : "";
      const representative = repRaw ? repRaw : null;

      const modelRaw = modelIdx >= 0 ? normalizeText(row[modelIdx]) : "";
      const model = modelRaw ? normalizeModel(modelRaw) : null;

      const variantRaw = variantIdx >= 0 ? normalizeText(row[variantIdx]) : "";
      const variant = variantRaw ? variantRaw : null;

      // Avoid counting blank artifact rows.
      if (!date && !nepaliMonth && !enquirySource && !representative && !model && !variant) continue;

      out.push({
        stage,
        date,
        nepaliMonth,
        enquirySource,
        representative,
        model,
        variant,
      });
    }
  }

  if (out.length === 0) warnings.push("No rows parsed from pipeline workbook (known sheets not found or empty).");
  return out;
}

function groupCount<T extends string>(items: { key: string; stage: T }[]) {
  const m = new Map<string, number>();
  for (const it of items) m.set(`${it.stage}__${it.key}`, (m.get(`${it.stage}__${it.key}`) ?? 0) + 1);
  return m;
}

export function buildPipelineSummary(rows: PipelineRow[]): PipelineSummary {
  const warnings: string[] = [];
  const stages: PipelineStage[] = ["visitsEvents", "pipeline", "booking", "dropouts", "delivered", "cancelled"];
  const totalByStage = Object.fromEntries(stages.map((s) => [s, 0])) as Record<PipelineStage, number>;
  for (const r of rows) totalByStage[r.stage] = (totalByStage[r.stage] ?? 0) + 1;

  const byMonthMap = groupCount(
    rows
      .filter((r) => r.nepaliMonth)
      .map((r) => ({ stage: r.stage, key: r.nepaliMonth as string })),
  );
  const byMonth = Array.from(byMonthMap.entries()).map(([k, count]) => {
    const [stage, month] = k.split("__");
    return { stage: stage as PipelineStage, month, count };
  });

  const byModelMap = groupCount(
    rows
      .filter((r) => r.model)
      .map((r) => ({ stage: r.stage, key: r.model as string })),
  );
  const byModel = Array.from(byModelMap.entries()).map(([k, count]) => {
    const [stage, model] = k.split("__");
    return { stage: stage as PipelineStage, model, count };
  });

  if (rows.length === 0) warnings.push("No pipeline rows available.");
  return { totalByStage, byMonth, byModel, warnings, rawRows: rows.length };
}

