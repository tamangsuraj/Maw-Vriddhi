import { Router, type IRouter } from "express";
import { listDataFiles } from "../services/data/fileIndex";

const router: IRouter = Router();

router.get("/data/files", (_req, res) => {
  const files = listDataFiles().map((f) => ({
    fileName: f.fileName,
    kind: f.kind,
    month: f.month,
    nepaliYear: f.nepaliYear,
    product: f.product,
    mtimeMs: f.mtimeMs,
    size: f.size,
  }));
  res.json({ files });
});

export default router;

