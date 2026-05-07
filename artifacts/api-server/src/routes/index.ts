import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dataRouter from "./data";
import masterSalesRouter from "./masterSales";
import masterSalesRowsRouter from "./masterSalesRows";
import masterStockRouter from "./masterStock";
import pipelineRouter from "./pipeline";
import monthPerformanceRouter from "./monthPerformance";
import dailyReportRouter from "./dailyReport";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dataRouter);
router.use(masterSalesRouter);
router.use(masterSalesRowsRouter);
router.use(masterStockRouter);
router.use(pipelineRouter);
router.use(monthPerformanceRouter);
router.use(dailyReportRouter);

export default router;
