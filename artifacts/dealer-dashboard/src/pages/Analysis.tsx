import { AppLayout } from "@/components/layout/AppLayout";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import {
  getMasterSalesRows,
  getMasterSalesSummary,
  getMasterStockSummary,
  getMonthPerformanceSummary,
  getPipelineSummary,
} from "@/lib/serverApi";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Package, Percent, ShoppingCart, Target, TrendingUp, Users } from "lucide-react";
import { ExportPdfButton } from "@/components/common/ExportPdfButton";
import { useRef } from "react";

const COLORS = ["#314CDC", "#8431A5", "#CF1079", "#10b981", "#f59e0b", "#06b6d4", "#8b5cf6", "#ef4444"];

type Brand = "nammi" | "vigo" | "seres";

const DEALERS = [
  { id: "all", label: "All Dealers", query: undefined as string | undefined },
  { id: "maw", label: "MAW", query: "MAW" },
  { id: "silvermoon", label: "Silvermoon", query: "Silver" },
  { id: "brisha", label: "Brisha", query: "Brisha" },
  { id: "carina", label: "Carina", query: "Carina" },
  { id: "euro", label: "Euro", query: "Euro" },
  { id: "narayani", label: "Narayani", query: "Narayani" },
  { id: "shreejana", label: "Shreejana", query: "Shrijana" },
  { id: "birtamode", label: "Birtamode", query: "Birt" },
  { id: "bhattarai", label: "Bhattarai & Brothers", query: "Bhattarai" },
  { id: "janakpur", label: "Janakpur", query: "Janakpur" },
  { id: "emrald", label: "Emrald", query: "Emrald" },
  { id: "rapti", label: "Rapti", query: "Rapti" },
  { id: "panas", label: "Panas", query: "Panas" },
] as const;

function num(v: number | null | undefined) {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

export default function Analysis() {
  const [brand, setBrand] = useState<Brand>("nammi");
  const [dealerId, setDealerId] = useState<string>("all");

  const effectiveDealerId = brand === "seres" ? "maw" : dealerId;
  const dealerQuery = DEALERS.find((d) => d.id === effectiveDealerId)?.query;

  const stockQuery = useQuery({
    queryKey: ["master-stock-summary"],
    queryFn: getMasterStockSummary,
    staleTime: 60_000,
  });

  const pipelineQuery = useQuery({
    queryKey: ["pipeline-summary"],
    queryFn: getPipelineSummary,
    staleTime: 60_000,
  });

  const salesQuery = useQuery({
    queryKey: ["master-sales-summary", brand, effectiveDealerId],
    queryFn: () => getMasterSalesSummary({ brand, dealer: dealerQuery }),
    staleTime: 60_000,
  });

  const rowsQuery = useQuery({
    queryKey: ["master-sales-rows", brand, effectiveDealerId],
    queryFn: () => getMasterSalesRows({ brand, dealer: dealerQuery }),
    staleTime: 60_000,
  });

  const monthPerfQuery = useQuery({
    queryKey: ["month-performance-analysis", brand],
    queryFn: () => getMonthPerformanceSummary({ product: brand }),
    staleTime: 60_000,
  });

  const brandLabel = brand.toUpperCase();
  const monthLabel = monthPerfQuery.data?.monthLabel ?? null;

  const monthlySalesData = salesQuery.data?.byMonth ?? [];
  const modelMixData = salesQuery.data?.byModel ?? [];
  const dealerPerfData = salesQuery.data?.byDealer ?? [];

  const kpi = useMemo(() => {
    const totalSales = num(salesQuery.data?.totalAchievement);
    const totalTarget = num(salesQuery.data?.totalTarget);
    const achievementPct =
      totalSales !== null && totalTarget !== null && totalTarget > 0 ? (totalSales / totalTarget) * 100 : null;

    const monthTotals = monthPerfQuery.data?.totals ?? null;
    const monthDealer = monthPerfQuery.data?.dealerTotals ?? [];
    const dealerRow =
      brand === "seres"
        ? monthDealer.find((d) => (d.dealer ?? "").toLowerCase().includes("maw"))
        : effectiveDealerId === "all"
          ? null
          : monthDealer.find((d) => (d.dealer ?? "").toLowerCase().includes(effectiveDealerId));

    const monthlyRetail = num(dealerRow?.retail ?? monthTotals?.retail);
    const monthlyBookings = num(dealerRow?.monthBooking ?? monthTotals?.monthBooking);
    const monthlyEnquiries = num(dealerRow?.enquiries ?? monthTotals?.enquiries);
    const conversionPct =
      monthlyRetail !== null && monthlyEnquiries !== null && monthlyEnquiries > 0 ? (monthlyRetail / monthlyEnquiries) * 100 : null;

    const inventoryBrand = (() => {
      const hit = (stockQuery.data?.byBrand ?? []).find((b) => b.brand.toLowerCase() === brand);
      return hit ? num(hit.inStock) : null;
    })();

    const pipelineCount = (() => {
      const v = (pipelineQuery.data?.totalByStage ?? {}) as Record<string, number | undefined>;
      return num(v["pipeline"]);
    })();

    const bestModel = (() => {
      const rows = (modelMixData ?? []).filter((m) => num(m.achievement) !== null);
      if (!rows.length) return null;
      const top = rows.sort((a, b) => (num(b.achievement) ?? 0) - (num(a.achievement) ?? 0))[0];
      return top?.model ?? null;
    })();

    const dealerContributionPct = (() => {
      if (brand === "seres" || effectiveDealerId === "all") return null;
      const total = totalSales;
      const row = dealerPerfData.find((d) => d.dealer.toLowerCase().includes(effectiveDealerId));
      const dAch = num(row?.achievement);
      if (total === null || total <= 0 || dAch === null) return null;
      return (dAch / total) * 100;
    })();

    return {
      totalSales,
      achievementPct,
      monthlyRetail,
      monthlyBookings,
      conversionPct,
      inventoryBrand,
      pipelineCount,
      bestModel,
      dealerContributionPct,
    };
  }, [salesQuery.data, monthPerfQuery.data, stockQuery.data, pipelineQuery.data, brand, effectiveDealerId, modelMixData, dealerPerfData]);

  const dailyTrendForScope = useMemo(() => {
    const data = monthPerfQuery.data;
    if (!data) return [];
    const per = data.perDealerDailyTrend ?? {};
    if (brand === "seres") {
      const hit = Object.entries(per).find(([k]) => k.toLowerCase().includes("maw"));
      return hit?.[1] ?? data.dailyTrend ?? [];
    }
    if (effectiveDealerId !== "all") {
      const hit = Object.entries(per).find(([k]) => k.toLowerCase().includes(effectiveDealerId));
      return hit?.[1] ?? [];
    }
    return data.dailyTrend ?? [];
  }, [monthPerfQuery.data, brand, effectiveDealerId]);

  const modelMixPie = useMemo(() => {
    return [...(modelMixData ?? [])]
      .map((m) => ({ name: m.model, value: num(m.achievement) }))
      .filter((m): m is { name: string; value: number } => typeof m.value === "number" && m.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [modelMixData]);

  const inventoryByModel = useMemo(() => {
    return (stockQuery.data?.byModel ?? [])
      .filter((m) => m.brand.toLowerCase() === brand)
      .sort((a, b) => b.inStock - a.inStock)
      .slice(0, 12);
  }, [stockQuery.data, brand]);

  const dealerRetailData = useMemo(() => {
    const dt = monthPerfQuery.data?.dealerTotals ?? [];
    const filtered = dt
      .filter((d) => {
        if (brand === "seres") return (d.dealer ?? "").toLowerCase().includes("maw");
        if (effectiveDealerId !== "all") return (d.dealer ?? "").toLowerCase().includes(effectiveDealerId);
        return true;
      })
      .filter((d) => (num(d.retail) ?? 0) > 0)
      .sort((a, b) => (num(b.retail) ?? 0) - (num(a.retail) ?? 0))
      .slice(0, 10)
      .map((d) => ({ dealer: d.dealer, retail: num(d.retail) ?? 0 }));

    return filtered;
  }, [monthPerfQuery.data, brand, effectiveDealerId]);

  const heatmap = useMemo(() => {
    const rows = rowsQuery.data?.rows ?? [];
    if (!rows.length) return null;
    const models = Array.from(new Set(rows.map((r) => r.model))).slice(0, 10);
    const months = Array.from(new Set(rows.map((r) => r.month)));

    const matrix = months.map((month) => {
      const values = models.map((model) => {
        const v = rows
          .filter((r) => r.month === month && r.model === model)
          .map((r) => r.achievement)
          .filter((n): n is number => typeof n === "number")
          .reduce((a, b) => a + b, 0);
        return { model, value: v };
      });
      return { month, values };
    });
    const all = matrix.flatMap((r) => r.values.map((v) => v.value));
    const max = Math.max(1, ...all);
    return { models, matrix, max };
  }, [rowsQuery.data]);

  const contentRef = useRef<HTMLDivElement | null>(null);

  return (
    <AppLayout title="Analysis" subtitle={`${brandLabel} · Enterprise analytics (Excel-only)`}>
      <div className="sticky top-0 z-10 -mx-6 px-6 py-3 bg-background/90 backdrop-blur border-b border-border mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {(["nammi", "vigo", "seres"] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setBrand(id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                  brand === id
                    ? "text-white bg-brand-gradient border-transparent"
                    : "text-muted-foreground bg-secondary border-secondary-border hover:bg-muted"
                }`}
              >
                {id.toUpperCase()}
              </button>
            ))}
          </div>

          {brand !== "seres" ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Dealer</span>
              <select
                value={effectiveDealerId}
                onChange={(e) => setDealerId(e.target.value)}
                className="bg-white border border-border rounded-md px-2 py-1 text-xs"
              >
                {DEALERS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="text-xs text-muted-foreground">Dealer: MAW</div>
          )}

          <ExportPdfButton
            targetRef={contentRef}
            filename={`MAW_Vriddhi_Analysis_${brand}_${effectiveDealerId}.pdf`}
            title={`MAW Vriddhi — Analysis · ${brandLabel} · ${brand === "seres" ? "MAW" : effectiveDealerId}`}
          />
        </div>
      </div>

      <div ref={contentRef}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Total Sales"
          value={kpi.totalSales !== null ? kpi.totalSales.toLocaleString() : "Data not available"}
          subValue="Master Sales (scope)"
          icon={<TrendingUp className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="Monthly Sales"
          value={kpi.monthlyRetail !== null ? kpi.monthlyRetail.toLocaleString() : "Data not available"}
          subValue={monthLabel ?? "Month report"}
          icon={<Target className="w-4 h-4" />}
          variant="success"
        />
        <KpiCard
          label="Monthly Bookings"
          value={kpi.monthlyBookings !== null ? kpi.monthlyBookings.toLocaleString() : "Data not available"}
          subValue="Month report"
          icon={<ShoppingCart className="w-4 h-4" />}
          variant="warning"
        />
        <KpiCard
          label="Conversion %"
          value={kpi.conversionPct !== null ? `${kpi.conversionPct.toFixed(1)}%` : "Data not available"}
          subValue="Monthly Retail ÷ Enquiries"
          icon={<Percent className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="Inventory Count"
          value={kpi.inventoryBrand !== null ? kpi.inventoryBrand.toLocaleString() : "Data not available"}
          subValue="Master Stock (brand)"
          icon={<Package className="w-4 h-4" />}
          variant="warning"
        />
        <KpiCard
          label="Pipeline Count"
          value={kpi.pipelineCount !== null ? kpi.pipelineCount.toLocaleString() : "Data not available"}
          subValue="Pipeline workbook (if present)"
          icon={<Users className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="Dealer Contribution"
          value={kpi.dealerContributionPct !== null ? `${kpi.dealerContributionPct.toFixed(1)}%` : "Data not available"}
          subValue={brand === "seres" ? "SERES uses MAW only" : "Dealer ACH ÷ Total ACH"}
          icon={<Target className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="Best Selling Model"
          value={kpi.bestModel ?? "Data not available"}
          subValue="By total achievement"
          icon={<TrendingUp className="w-4 h-4" />}
          variant="default"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Sales Trend — Monthly Target vs Achievement</CardTitle>
          </CardHeader>
          <CardContent>
            {monthlySalesData.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available (no master sales rows parsed).</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={monthlySalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="target" stroke="#8431A5" strokeWidth={2} dot={{ r: 2 }} name="Target" />
                  <Line type="monotone" dataKey="achievement" stroke="#314CDC" strokeWidth={2} dot={{ r: 2 }} name="Achievement" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Model Mix — Contribution (Top 8)</CardTitle>
          </CardHeader>
          <CardContent>
            {modelMixPie.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available (no model breakdown in master sales).</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={modelMixPie} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                    {modelMixPie.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Performance — Achievement Ranking</CardTitle>
          </CardHeader>
          <CardContent>
            {dealerPerfData.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available (no dealer breakdown in master sales).</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={[...dealerPerfData]
                    .filter((d) => (num(d.achievement) ?? 0) > 0)
                    .sort((a, b) => (num(b.achievement) ?? 0) - (num(a.achievement) ?? 0))
                    .slice(0, 12)}
                  barGap={4}
                  barCategoryGap="35%"
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="dealer" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={70} />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="achievement" name="Achievement" fill="#314CDC" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Month Performance — Daily Trend (scope)</CardTitle>
          </CardHeader>
          <CardContent>
            {dailyTrendForScope.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available (no daily trend for this scope).</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={dailyTrendForScope}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area type="monotone" dataKey="enquiries" stroke="#314CDC" fill="rgba(49, 76, 220, 0.12)" name="Enquiries" />
                  <Area type="monotone" dataKey="bookings" stroke="#8431A5" fill="rgba(132, 49, 165, 0.10)" name="Bookings" />
                  <Area type="monotone" dataKey="retail" stroke="#CF1079" fill="rgba(207, 16, 121, 0.10)" name="Retail" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Inventory — In Stock by Model (Top 12)</CardTitle>
          </CardHeader>
          <CardContent>
            {inventoryByModel.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available (no master stock breakdown for this brand).</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={inventoryByModel} barGap={4} barCategoryGap="35%">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="model" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-20} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="inStock" name="In Stock" fill="#10b981" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Comparison — Month-to-date Retail (Top 10)</CardTitle>
          </CardHeader>
          <CardContent>
            {dealerRetailData.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available (no monthly dealer totals).</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={dealerRetailData} barGap={4} barCategoryGap="35%">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="dealer" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={70} />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="retail" name="Retail" fill="#CF1079" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Month × Model Heatmap (Achievement)</CardTitle>
        </CardHeader>
        <CardContent>
          {!heatmap ? (
            <div className="text-sm text-muted-foreground">Data not available (no master sales rows to build heatmap).</div>
          ) : (
            <div className="overflow-auto">
              <table className="min-w-[760px] w-full text-xs">
                <thead>
                  <tr className="text-muted-foreground">
                    <th className="text-left py-2 pr-3">Month</th>
                    {heatmap.models.map((m) => (
                      <th key={m} className="text-left py-2 px-2 whitespace-nowrap">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {heatmap.matrix.map((row) => (
                    <tr key={row.month} className="border-t border-border/50">
                      <td className="py-2 pr-3 font-medium whitespace-nowrap">{row.month}</td>
                      {row.values.map((v) => {
                        const pct = Math.min(1, v.value / heatmap.max);
                        return (
                          <td key={v.model} className="py-2 px-2">
                            <div
                              className="rounded-md px-2 py-1"
                              style={{
                                background: `color-mix(in oklab, var(--brand-1) ${Math.round(15 + pct * 70)}%, white)`,
                              }}
                            >
                              {v.value ? v.value.toLocaleString() : "—"}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </AppLayout>
  );
}

