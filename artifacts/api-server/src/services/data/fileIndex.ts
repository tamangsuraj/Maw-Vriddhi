import fs from "fs";
import path from "path";
import { getDataDir } from "../excel/paths";

export type DataFileKind =
  | "master-sales"
  | "master-stock"
  | "pipeline"
  | "month-performance";

export type MonthPerformanceProduct = "nammi" | "vigo" | "seres";

export type DataFileMeta = {
  fileName: string;
  absPath: string;
  kind: DataFileKind;
  month?: string;
  nepaliYear?: string;
  product?: MonthPerformanceProduct;
  mtimeMs: number;
  size: number;
};

function parseMonthPerformance(fileName: string) {
  const base = fileName.toLowerCase();
  const monthMatch = fileName.match(
    /(Baisakh|Jestha|Ashar|Shrawan|Sharawan|Bhadra|Ashwin|Asoj|Kartik|Mangsir|Mangshir|Poush|Paush|Magh|Falgun|Chaitra)/i,
  );
  const yearMatch = fileName.match(/\b(20\d{2}|208\d)\b/);

  let product: MonthPerformanceProduct | undefined;
  if (base.includes("seres")) product = "seres";
  else if (base.includes("vigo")) product = "vigo";
  else if (base.includes("nammi")) product = "nammi";

  return {
    month: monthMatch ? monthMatch[1] : undefined,
    nepaliYear: yearMatch ? yearMatch[1] : undefined,
    product,
  };
}

export function listDataFiles(): DataFileMeta[] {
  const dir = getDataDir();
  const entries = fs.readdirSync(dir);
  const files = entries
    .filter((f) => /\.(xlsx|xls)$/i.test(f))
    .map((fileName) => {
      const absPath = path.resolve(dir, fileName);
      const st = fs.statSync(absPath);

      const lower = fileName.toLowerCase();
      let kind: DataFileKind = "month-performance";
      if (lower.includes("master sheet") && lower.includes("sales")) kind = "master-sales";
      else if (lower.includes("master stock")) kind = "master-stock";
      else if (lower.includes("pipeline")) kind = "pipeline";

      const mp = kind === "month-performance" ? parseMonthPerformance(fileName) : {};

      return {
        fileName,
        absPath,
        kind,
        ...(mp as Record<string, unknown>),
        mtimeMs: st.mtimeMs,
        size: st.size,
      } as DataFileMeta;
    })
    .sort((a, b) => a.fileName.localeCompare(b.fileName));

  return files;
}

