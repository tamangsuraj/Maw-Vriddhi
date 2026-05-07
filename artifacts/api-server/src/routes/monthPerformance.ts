import { Router, type IRouter } from "express";
import { listDataFiles } from "../services/data/fileIndex";
import { buildMonthPerformanceFromWorkbook, detectMonthProductFromFilename } from "../services/data/monthPerformance";

const router: IRouter = Router();

router.get("/month-performance/summary", (req, res) => {
  const product = typeof req.query.product === "string" ? req.query.product.toLowerCase() : null;
  const month = typeof req.query.month === "string" ? req.query.month.toLowerCase() : null;

  const candidates = listDataFiles()
    .filter((f) => f.kind === "month-performance")
    .filter((f) => {
      if (product && (f.product ?? "").toLowerCase() !== product) return false;
      if (month && (f.month ?? "").toLowerCase() !== month) return false;
      return true;
    });

  const file = candidates.sort((a, b) => b.mtimeMs - a.mtimeMs)[0];
  if (!file) {
    res.status(404).json({
      error: "Month performance file not found. Try query params like ?product=nammi&month=Baisakh",
    });
    return;
  }

  const detected = detectMonthProductFromFilename(file.fileName) ?? file.product ?? "nammi";
  const summary = buildMonthPerformanceFromWorkbook({
    absPath: file.absPath,
    fileName: file.fileName,
    product: detected,
  });

  res.json({ fileName: file.fileName, ...summary });
  return;
});

export default router;

