import xlsx from "xlsx";

export type SheetMatrix = (string | number | boolean | Date | null)[];

export function sheetToMatrix(ws: xlsx.WorkSheet) {
  return xlsx.utils.sheet_to_json(ws, {
    header: 1,
    blankrows: false,
    defval: null,
    raw: true,
  }) as SheetMatrix[];
}

export function isEmptyRow(row: unknown[]) {
  return row.every((v) => v === null || v === "" || (typeof v === "string" && v.trim() === ""));
}

export function normalizeText(v: unknown) {
  if (v === null || v === undefined) return "";
  return String(v).replace(/\s+/g, " ").trim();
}

export function toNumber(v: unknown) {
  if (v === null || v === undefined || v === "") return null;
  if (typeof v === "number" && Number.isFinite(v)) return v;
  const s = normalizeText(v)
    .replace(/[,]/g, "")
    .replace(/[^\d.\-]/g, "");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function toDate(v: unknown) {
  if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
  // Excel can store dates as serial numbers (days since 1899-12-30).
  if (typeof v === "number" && Number.isFinite(v)) {
    const ms = Math.round((v - 25569) * 86400 * 1000);
    const d = new Date(ms);
    if (!Number.isNaN(d.getTime())) return d;
  }
  if (typeof v === "string") {
    const d = new Date(v);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return null;
}

