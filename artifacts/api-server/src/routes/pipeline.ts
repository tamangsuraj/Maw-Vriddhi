import { Router, type IRouter } from "express";
import { listDataFiles } from "../services/data/fileIndex";
import { parsePipeline, buildPipelineSummary } from "../services/data/pipeline";

const router: IRouter = Router();

router.get("/pipeline/summary", (_req, res) => {
  const files = listDataFiles().filter((f) => f.kind === "pipeline");
  const file = files[0];
  if (!file) {
    res.status(404).json({ error: "Pipeline file not found in /data" });
    return;
  }

  const rows = parsePipeline(file.absPath);
  const summary = buildPipelineSummary(rows);
  res.json({ fileName: file.fileName, ...summary });
  return;
});

export default router;

