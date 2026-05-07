import { Router, type IRouter } from "express";
import { listDataFiles } from "../services/data/fileIndex";
import { parseMasterSalesDealerMonthTable } from "../services/data/masterSales";

const router: IRouter = Router();

function inferBrandFromModel(model: string) {
  const m = model.toLowerCase();
  if (m.includes("nammi")) return "nammi";
  if (m.includes("vigo")) return "vigo";
  if (m.includes("seres")) return "seres";
  return null;
}

router.get("/master-sales/rows", (req, res) => {
  const files = listDataFiles().filter((f) => f.kind === "master-sales");
  const file = files[0];
  if (!file) {
    res.status(404).json({ error: "Master sales file not found in /data" });
    return;
  }

  const month = typeof req.query.month === "string" ? req.query.month : null;
  const dealer = typeof req.query.dealer === "string" ? req.query.dealer : null;
  const model = typeof req.query.model === "string" ? req.query.model : null;
  const brand = typeof req.query.brand === "string" ? req.query.brand.toLowerCase() : null;

  let rows = parseMasterSalesDealerMonthTable(file.absPath);
  if (brand) rows = rows.filter((r) => inferBrandFromModel(r.model)?.toLowerCase() === brand);
  if (month) rows = rows.filter((r) => r.month.toLowerCase() === month.toLowerCase());
  if (dealer) rows = rows.filter((r) => r.dealer.toLowerCase().includes(dealer.toLowerCase()));
  if (model) rows = rows.filter((r) => r.model.toLowerCase().includes(model.toLowerCase()));

  // Safety cap (should be small for these workbooks)
  const capped = rows.slice(0, 50_000);
  res.json({ fileName: file.fileName, rows: capped, truncated: rows.length > capped.length });
});

export default router;

