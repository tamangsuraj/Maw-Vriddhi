import { AppLayout } from "@/components/layout/AppLayout";
import { KpiCard } from "@/components/dashboard/KpiCard";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users, TrendingUp, ShoppingCart, Package, Percent, Target, FileDown, Loader2,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemo, useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDataFiles, getMasterSalesSummary, getMasterStockSummary, getMonthPerformanceSummary, getPipelineSummary } from "@/lib/serverApi";
import { ExportPdfButton } from "@/components/common/ExportPdfButton";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

  const filesQuery = useQuery({
    queryKey: ["data-files"],
    queryFn: getDataFiles,
    staleTime: 30_000,
  });

  const monthPerfFiles = useMemo(() => {
    const files = filesQuery.data?.files ?? [];
    return files.filter((f) => f.kind === "month-performance");
  }, [filesQuery.data]);

  const productOptions = useMemo(() => {
    const set = new Set<string>();
    for (const f of monthPerfFiles) {
      if (f.product) set.add(f.product.toLowerCase());
    }
    return Array.from(set)
      .sort()
      .map((p) => ({ id: p, label: p.charAt(0).toUpperCase() + p.slice(1) }));
  }, [monthPerfFiles]);

  useEffect(() => {
    if (!selectedProduct && productOptions.length > 0) {
      setSelectedProduct(productOptions[0]?.id ?? null);
    }
  }, [productOptions, selectedProduct]);

  const latestMonthForSelectedProduct = useMemo(() => {
    if (!selectedProduct) return null;
    const pool = monthPerfFiles.filter(
      (f) => (f.product ?? "").toLowerCase() === selectedProduct.toLowerCase(),
    );
    if (!pool.length) return null;
    const file = pool.sort((a, b) => b.mtimeMs - a.mtimeMs)[0];
    return { product: file.product, month: file.month, monthLabel: file.month ?? "Current Month" };
  }, [monthPerfFiles, selectedProduct]);

  const prevMonthForSelectedProduct = useMemo(() => {
    if (!selectedProduct) return null;
    const pool = monthPerfFiles
      .filter((f) => (f.product ?? "").toLowerCase() === selectedProduct.toLowerCase())
      .sort((a, b) => b.mtimeMs - a.mtimeMs);
    const prev = pool[1];
    if (!prev) return null;
    return { product: prev.product, month: prev.month, monthLabel: prev.month ?? "Previous Month" };
  }, [monthPerfFiles, selectedProduct]);

  const monthPerfQuery = useQuery({
    enabled: !!latestMonthForSelectedProduct,
    queryKey: ["month-performance", latestMonthForSelectedProduct?.product, latestMonthForSelectedProduct?.month],
    queryFn: () =>
      getMonthPerformanceSummary({
        product: latestMonthForSelectedProduct?.product,
        month: latestMonthForSelectedProduct?.month,
      }),
    staleTime: 30_000,
  });

  const prevMonthPerfQuery = useQuery({
    enabled: !!prevMonthForSelectedProduct,
    queryKey: ["month-performance-prev", prevMonthForSelectedProduct?.product, prevMonthForSelectedProduct?.month],
    queryFn: () =>
      getMonthPerformanceSummary({
        product: prevMonthForSelectedProduct?.product,
        month: prevMonthForSelectedProduct?.month,
      }),
    staleTime: 30_000,
  });

  const pipelineQuery = useQuery({
    queryKey: ["pipeline-summary"],
    queryFn: getPipelineSummary,
    staleTime: 30_000,
  });

  const stockQuery = useQuery({
    queryKey: ["master-stock-summary"],
    queryFn: getMasterStockSummary,
    staleTime: 30_000,
  });

  const masterSalesQuery = useQuery({
    enabled: !!latestMonthForSelectedProduct?.month,
    queryKey: ["master-sales-summary", latestMonthForSelectedProduct?.month],
    queryFn: () => getMasterSalesSummary({ month: latestMonthForSelectedProduct?.month }),
    staleTime: 30_000,
  });

  const trend = (monthPerfQuery.data?.dailyTrend ?? []).map((d) => ({
    date: String(d.day),
    enquiries: d.enquiries ?? 0,
    bookings: d.bookings ?? 0,
    retail: d.retail ?? 0,
  }));

  const totalEnquiries = monthPerfQuery.data?.totals.enquiries ?? null;
  const totalBookings = monthPerfQuery.data?.totals.monthBooking ?? null;
  const totalRetail = monthPerfQuery.data?.totals.retail ?? null;
  const conversionRate =
    typeof totalEnquiries === "number" && totalEnquiries > 0 && typeof totalRetail === "number"
      ? ((totalRetail / totalEnquiries) * 100).toFixed(1)
      : null;

  const prevEnquiries = prevMonthPerfQuery.data?.totals.enquiries ?? null;
  const prevBookings = prevMonthPerfQuery.data?.totals.monthBooking ?? null;
  const prevRetail = prevMonthPerfQuery.data?.totals.retail ?? null;
  const prevConversion =
    typeof prevEnquiries === "number" && prevEnquiries > 0 && typeof prevRetail === "number"
      ? (prevRetail / prevEnquiries) * 100
      : null;

  const pctChange = (current: number | null, prev: number | null) => {
    if (typeof current !== "number" || typeof prev !== "number" || prev <= 0) return undefined;
    return ((current - prev) / prev) * 100;
  };

  const enquiriesTrend = pctChange(totalEnquiries, prevEnquiries);
  const bookingsTrend = pctChange(totalBookings, prevBookings);
  const retailTrend = pctChange(totalRetail, prevRetail);
  const conversionTrend = typeof conversionRate === "string" && typeof prevConversion === "number" && prevConversion > 0
    ? ((Number(conversionRate) - prevConversion) / prevConversion) * 100
    : undefined;

  const totalStock: number | null = typeof stockQuery.data?.inStockVehicles === "number" ? stockQuery.data.inStockVehicles : null;

  const targetAchievement: number | null = (() => {
    const t = masterSalesQuery.data?.totalTarget ?? null;
    const a = masterSalesQuery.data?.totalAchievement ?? null;
    if (typeof t === "number" && t > 0 && typeof a === "number") return (a / t) * 100;
    return null;
  })();

  const comparisonLabel = prevMonthForSelectedProduct?.month
    ? `vs ${prevMonthForSelectedProduct.month} MTD`
    : "vs previous MTD";

  const pieData = (monthPerfQuery.data?.dealerTotals ?? [])
    .filter((d) => (d.retail ?? 0) > 0)
    .map((d) => ({
      name: d.dealer,
      value: d.retail ?? 0,
    }));

  const topDealers = [...(monthPerfQuery.data?.dealerTotals ?? [])]
    .filter((d) => (d.retail ?? 0) > 0)
    .sort((a, b) => (b.retail ?? 0) - (a.retail ?? 0))
    .slice(0, 4);

  const pipelineFunnel = useMemo(() => {
    const totalByStage = pipelineQuery.data?.totalByStage ?? {};
    const order = [
      { stage: "Visits/Events", key: "visitsEvents", fill: "#3b82f6" },
      { stage: "Pipeline", key: "pipeline", fill: "#60a5fa" },
      { stage: "Booking", key: "booking", fill: "#f59e0b" },
      { stage: "Delivered", key: "delivered", fill: "#10b981" },
      { stage: "Dropouts", key: "dropouts", fill: "#ef4444" },
      { stage: "Cancelled", key: "cancelled", fill: "#8b5cf6" },
    ];
    return order.map((o) => {
      const value =
        typeof (totalByStage as Record<string, number | undefined>)[o.key] === "number"
          ? (totalByStage as Record<string, number | undefined>)[o.key]
          : 0;
      return {
        stage: o.stage,
        count: Number(value ?? 0),
        fill: o.fill,
      };
    });
  }, [pipelineQuery.data]);

  return (
    <AppLayout
      title="Dashboard"
      subtitle={
        monthPerfQuery.data
          ? `MAW Nepal — ${monthPerfQuery.data.monthLabel} · ${monthPerfQuery.data.product.toUpperCase()}`
          : "MAW Nepal — Data not loaded"
      }
    >
      <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          {productOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedProduct(opt.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                selectedProduct === opt.id
                  ? "text-white bg-brand-gradient border-transparent"
                  : "text-muted-foreground bg-secondary border-secondary-border hover:bg-muted"
              }`}
            >
              {opt.label}
            </button>
          ))}
          {productOptions.length === 0 && (
            <span className="text-xs text-muted-foreground">No monthly brand reports detected.</span>
          )}
        </div>
        <div className="flex justify-end">
          <ExportPdfButton
            targetRef={contentRef}
            filename={`MAW_Vriddhi_Dashboard_${monthPerfQuery.data?.product ?? "brand"}.pdf`}
            title={`MAW Vriddhi — Dashboard · ${monthPerfQuery.data?.monthLabel ?? ""}`}
          />
        </div>
      </div>
      <div ref={contentRef}>
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-lg" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KpiCard
            label="Total Enquiries"
            value={typeof totalEnquiries === "number" ? totalEnquiries.toLocaleString() : "Data not available"}
            subValue={monthPerfQuery.data ? `${monthPerfQuery.data.monthLabel} — ${monthPerfQuery.data.product.toUpperCase()}` : undefined}
            trend={enquiriesTrend}
            trendLabel={comparisonLabel}
            icon={<Users className="w-4 h-4" />}
            variant="default"
          />
          <KpiCard
            label="Total Bookings"
            value={typeof totalBookings === "number" ? totalBookings.toLocaleString() : "Data not available"}
            subValue="Month booking (from Excel)"
            trend={bookingsTrend}
            trendLabel={comparisonLabel}
            icon={<ShoppingCart className="w-4 h-4" />}
            variant="success"
          />
          <KpiCard
            label="Total Retail"
            value={typeof totalRetail === "number" ? totalRetail.toLocaleString() : "Data not available"}
            subValue={
              typeof targetAchievement === "number"
                ? `Units retail (from Excel) · Ach: ${targetAchievement.toFixed(1)}%`
                : "Units retail (from Excel)"
            }
            trend={retailTrend}
            trendLabel={comparisonLabel}
            icon={<TrendingUp className="w-4 h-4" />}
            variant="default"
          />
          <KpiCard
            label="Conversion Rate"
            value={conversionRate ? `${conversionRate}%` : "Data not available"}
            subValue="Enquiry → Retail"
            trend={conversionTrend}
            trendLabel={comparisonLabel}
            icon={<Percent className="w-4 h-4" />}
            variant="warning"
          />
          <KpiCard
            label="Stock Available"
            value={typeof totalStock === "number" ? totalStock.toLocaleString() : "Data not available"}
            subValue="Will be sourced from Master Stock"
            icon={<Package className="w-4 h-4" />}
            variant="warning"
          />
          <KpiCard
            label="Target Achievement"
            value={typeof targetAchievement === "number" ? `${targetAchievement.toFixed(1)}%` : "Data not available"}
            subValue={
              latestMonthForSelectedProduct?.month
                ? `Retail vs target — ${latestMonthForSelectedProduct.month}`
                : "Retail vs target"
            }
            icon={<Target className="w-4 h-4" />}
            variant="default"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Daily Trend — Enquiries, Bookings, Retail</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={40} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="enquiries" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} name="Enquiries" />
                <Line type="monotone" dataKey="bookings" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2 }} name="Bookings" />
                <Line type="monotone" dataKey="retail" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} name="Retail" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Retail Contribution — Month-to-date</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={topDealers.map((d) => ({ dealer: d.dealer, retail: d.retail ?? 0 }))}
                barGap={2}
                barCategoryGap="30%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="dealer" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={55} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="retail" fill="#10b981" name="Retail" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Retail Contribution — Baisakh MTD</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                  {pieData.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Sales Funnel — FY 2082-83 YTD</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 pt-2">
              {pipelineFunnel.map((stage, i) => (
                <div key={stage.stage} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-medium">{stage.stage}</span>
                    <span className="font-semibold text-foreground">{stage.count.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-5 overflow-hidden">
                    <div
                      className="h-5 rounded-full transition-all duration-700 flex items-center justify-end pr-2"
                      style={{ width: `${pipelineFunnel[0]?.count ? (stage.count / pipelineFunnel[0].count) * 100 : 0}%`, background: stage.fill }}
                    >
                      <span className="text-white text-[10px] font-bold">
                        {pipelineFunnel[0]?.count ? ((stage.count / pipelineFunnel[0].count) * 100).toFixed(0) : "0"}%
                      </span>
                    </div>
                  </div>
                  {i < pipelineFunnel.length - 2 && (
                    <div className="text-[10px] text-muted-foreground text-right">
                      {stage.count > 0
                        ? `${(((pipelineFunnel[i + 1].count ?? 0) / stage.count) * 100).toFixed(0)}%`
                        : "0%"}{" "}
                      → next stage
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Card className="border-card-border bg-card p-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Top Performers — Baisakh</div>
            <div className="space-y-2">
              {topDealers.map((d, i) => (
                <div key={d.dealer} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                    <span className="text-xs text-foreground truncate max-w-[160px]">{d.dealer}</span>
                  </div>
                  <Badge variant="secondary" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-0">{d.retail ?? 0} units</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
      </div>
    </AppLayout>
  );
}
