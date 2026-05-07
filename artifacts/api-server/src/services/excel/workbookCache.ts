import fs from "fs";
import xlsx from "xlsx";

type CacheEntry = {
  mtimeMs: number;
  workbook: xlsx.WorkBook;
};

const cache = new Map<string, CacheEntry>();

export function readWorkbookCached(absPath: string) {
  const stat = fs.statSync(absPath);
  const cached = cache.get(absPath);
  if (cached && cached.mtimeMs === stat.mtimeMs) return cached.workbook;

  const workbook = xlsx.readFile(absPath, {
    cellDates: true,
    cellNF: false,
    cellText: true,
  });

  cache.set(absPath, { mtimeMs: stat.mtimeMs, workbook });
  return workbook;
}

