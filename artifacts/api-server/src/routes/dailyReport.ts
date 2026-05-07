import { Router, type IRouter } from "express";
import path from "path";
import { getDataDir } from "../services/excel/paths";
import fs from "fs";
import { parseDailyReportingWorkbook } from "../services/data/dailyReport";

const router: IRouter = Router();

router.get("/daily-report/summary", (_req, res) => {
  const dataDir = getDataDir();
  const fileName = "Daily Reporting.xlsx";
  const absPath = path.resolve(dataDir, fileName);

  if (!fs.existsSync(absPath)) {
    res.status(404).json({ error: 'Daily Reporting.xlsx not found in /data' });
    return;
  }

  const summary = parseDailyReportingWorkbook(absPath, fileName);
  res.json(summary);
});

export default router;

