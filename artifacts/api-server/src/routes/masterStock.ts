import { Router, type IRouter } from "express";
import { listDataFiles } from "../services/data/fileIndex";
import { parseMasterStock, buildMasterStockSummary, buildMasterStockInsights } from "../services/data/masterStock";

const router: IRouter = Router();

router.get("/master-stock/summary", (_req, res) => {
  const files = listDataFiles().filter((f) => f.kind === "master-stock");
  const file = files[0];
  if (!file) {
    res.status(404).json({ error: "Master stock file not found in /data" });
    return;
  }

  const items = parseMasterStock(file.absPath);
  const summary = buildMasterStockSummary(items);
  res.json({ fileName: file.fileName, ...summary });
  return;
});

router.get("/master-stock/insights", (_req, res) => {
  const files = listDataFiles().filter((f) => f.kind === "master-stock");
  const file = files[0];
  if (!file) {
    res.status(404).json({ error: "Master stock file not found in /data" });
    return;
  }

  const items = parseMasterStock(file.absPath);
  const insights = buildMasterStockInsights(items);
  res.json({ fileName: file.fileName, ...insights });
  return;
});

export default router;

