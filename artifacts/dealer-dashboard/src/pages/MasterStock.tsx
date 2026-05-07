import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { useQuery } from "@tanstack/react-query";
import { getMasterStockInsights, getMasterStockSummary } from "@/lib/serverApi";
import { AlertTriangle, Package, MapPin, Clock, Layers } from "lucide-react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function MasterStock() {
  const summaryQ = useQuery({
    queryKey: ["master-stock-summary"],
    queryFn: getMasterStockSummary,
    staleTime: 30_000,
  });

  const insightsQ = useQuery({
    queryKey: ["master-stock-insights"],
    queryFn: getMasterStockInsights,
    staleTime: 30_000,
  });

  const s = summaryQ.data ?? null;
  const i = insightsQ.data ?? null;
  const byBrand = s?.byBrand ?? [];
  const low = s?.lowStockAlerts ?? [];

  const percent = (n: number | null | undefined) => (typeof n === "number" ? `${Math.round(n * 100)}%` : "Data not available");
  const fmtDate = (iso: string | null | undefined) => {
    if (!iso) return "Data not available";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "Data not available";
    return d.toLocaleDateString();
  };

  const ageing = i?.ageingBuckets ?? [];
  const aged90 = ageing.find((b) => b.bucket === "90+")?.inStock ?? null;
  const inStock = i?.inStockVehicles ?? null;
  const aged90Rate = typeof aged90 === "number" && typeof inStock === "number" && inStock > 0 ? aged90 / inStock : null;

  const statusMix = (i?.byStatus ?? []).filter((r) => r.total > 0).slice(0, 6);
  const statusPie = statusMix.map((r) => ({ name: r.status, value: r.inStock }));

  const PIE = ["#314CDC", "#8431A5", "#CF1079", "#10b981", "#f59e0b", "#ef4444"];

  return (
    <AppLayout title="Master Stock" subtitle={i ? `Source: ${i.fileName}` : s ? `Source: ${s.fileName}` : "Loading…"}>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
        <KpiCard
          label="Total Vehicles"
          value={typeof s?.totalVehicles === "number" ? s.totalVehicles.toLocaleString() : "Data not available"}
          subValue="Parsed vehicle rows (NAMMI + SERES sheets)"
          icon={<Package className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="In Stock"
          value={typeof s?.inStockVehicles === "number" ? s.inStockVehicles.toLocaleString() : "Data not available"}
          subValue="Vehicle Status = Instock"
          icon={<Package className="w-4 h-4" />}
          variant="warning"
        />
        <KpiCard
          label="In Stock Rate"
          value={percent(i?.inStockRate)}
          subValue="In Stock ÷ Total rows"
          icon={<Layers className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="Low Stock Alerts"
          value={low.length ? low.length.toLocaleString() : low.length === 0 && s ? "0" : "Data not available"}
          subValue="Models with ≤ 5 in-stock units"
          icon={<AlertTriangle className="w-4 h-4" />}
          variant={low.length ? "danger" : "success"}
        />
        <KpiCard
          label="Stock Locations"
          value={i ? i.distinctLocations.toLocaleString() : "Data not available"}
          subValue="Distinct stock locations detected"
          icon={<MapPin className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="Aged 90+ days"
          value={typeof aged90 === "number" ? aged90.toLocaleString() : "Data not available"}
          subValue={typeof aged90Rate === "number" ? `${Math.round(aged90Rate * 100)}% of in-stock` : "Invoice dates required"}
          icon={<Clock className="w-4 h-4" />}
          variant={typeof aged90Rate === "number" && aged90Rate >= 0.25 ? "danger" : "warning"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">In Stock by Brand</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={byBrand} barGap={4} barCategoryGap="40%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="brand" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="inStock" fill="#f59e0b" name="In Stock" radius={[3, 3, 0, 0]} />
                <Bar dataKey="total" fill="#3b82f6" name="Total Rows" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Stock Ageing (In Stock)</CardTitle>
          </CardHeader>
          <CardContent>
            {!i ? (
              <div className="text-sm text-muted-foreground">Data not available.</div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-border bg-white px-3 py-2">
                    <div className="text-[11px] text-muted-foreground">Oldest invoice (in-stock)</div>
                    <div className="text-sm font-semibold text-foreground mt-0.5 tabular-nums">{fmtDate(i.oldestInvoiceDate)}</div>
                  </div>
                  <div className="rounded-lg border border-border bg-white px-3 py-2">
                    <div className="text-[11px] text-muted-foreground">Missing invoice dates</div>
                    <div className="text-sm font-semibold text-foreground mt-0.5 tabular-nums">{i.missingInvoiceDate.toLocaleString()}</div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={ageing} barGap={4} barCategoryGap="45%">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="bucket" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                    <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                    <Bar dataKey="inStock" fill="#CF1079" name="In Stock" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="text-[11px] text-muted-foreground">
                  Avg age: <span className="tabular-nums">{i.ageDays.average ?? "—"}</span> days · P90 age:{" "}
                  <span className="tabular-nums">{i.ageDays.p90 ?? "—"}</span> days
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Status Mix (In Stock)</CardTitle>
          </CardHeader>
          <CardContent>
            {!i ? (
              <div className="text-sm text-muted-foreground">Data not available.</div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <div>In-stock by status label</div>
                  <div>Total in-stock: {i.inStockVehicles.toLocaleString()}</div>
                </div>
                <div className="grid grid-cols-2 gap-3 items-center">
                  <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={statusPie} dataKey="value" nameKey="name" innerRadius={52} outerRadius={78} paddingAngle={2}>
                          {statusPie.map((_, idx) => (
                            <Cell key={idx} fill={PIE[idx % PIE.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2">
                    {statusMix.length === 0 ? (
                      <div className="text-sm text-muted-foreground">Data not available.</div>
                    ) : (
                      statusMix.map((r, idx) => (
                        <div key={r.status} className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="h-2.5 w-2.5 rounded-full" style={{ background: PIE[idx % PIE.length] }} />
                            <div className="text-xs text-foreground truncate">{r.status}</div>
                          </div>
                          <div className="text-xs text-muted-foreground tabular-nums">{r.inStock.toLocaleString()}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Top Models by In Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={[...(s?.byModel ?? [])].sort((a, b) => b.inStock - a.inStock).slice(0, 14)}
                barGap={4}
                barCategoryGap="35%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="inStock" fill="#10b981" name="In Stock" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Top Locations by In Stock</CardTitle>
          </CardHeader>
          <CardContent>
            {!i ? (
              <div className="text-sm text-muted-foreground">Data not available.</div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={i.byLocation} layout="vertical" margin={{ left: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis type="category" dataKey="location" width={110} tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="inStock" fill="#314CDC" name="In Stock" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Operational Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-lg border border-border bg-white p-4">
              <div className="text-xs font-semibold text-foreground">Low Stock Risk (≤ 5 units)</div>
              <div className="text-[11px] text-muted-foreground mt-1">
                Prioritize replenishment / transfers for models nearing stock-out.
              </div>

              {low.length === 0 ? (
                <div className="mt-3 text-sm text-muted-foreground">No low stock alerts detected from the Excel data.</div>
              ) : (
                <div className="mt-3 overflow-auto">
                  <table className="w-full text-sm">
                    <thead className="text-xs text-muted-foreground border-b border-border">
                      <tr>
                        <th className="text-left py-2 pr-3">Brand</th>
                        <th className="text-left py-2 px-3">Model</th>
                        <th className="text-right py-2 pl-3">In Stock</th>
                      </tr>
                    </thead>
                    <tbody>
                      {low.slice(0, 10).map((r) => (
                        <tr key={`${r.brand}-${r.model}`} className="border-b border-border/50">
                          <td className="py-2 pr-3">{r.brand}</td>
                          <td className="py-2 px-3">{r.model}</td>
                          <td className="py-2 pl-3 text-right tabular-nums">{r.inStock}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {low.length > 10 ? (
                    <div className="text-[11px] text-muted-foreground mt-2">Showing top 10 of {low.length} alerts.</div>
                  ) : null}
                </div>
              )}
            </div>

            <div className="rounded-lg border border-border bg-white p-4">
              <div className="text-xs font-semibold text-foreground">Ageing Risk (slow-moving)</div>
              <div className="text-[11px] text-muted-foreground mt-1">
                Based on invoice dates from the Excel rows (missing dates reduce confidence).
              </div>

              {!i ? (
                <div className="mt-3 text-sm text-muted-foreground">Data not available.</div>
              ) : (
                <div className="mt-3 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-md border border-border px-3 py-2">
                      <div className="text-[11px] text-muted-foreground">Avg age (in-stock)</div>
                      <div className="text-sm font-semibold text-foreground mt-0.5 tabular-nums">
                        {i.ageDays.average ?? "Data not available"} {typeof i.ageDays.average === "number" ? "days" : ""}
                      </div>
                    </div>
                    <div className="rounded-md border border-border px-3 py-2">
                      <div className="text-[11px] text-muted-foreground">90+ days (in-stock)</div>
                      <div className="text-sm font-semibold text-foreground mt-0.5 tabular-nums">
                        {typeof aged90 === "number" ? aged90.toLocaleString() : "Data not available"}
                      </div>
                    </div>
                  </div>

                  {i.topAgedModels.length === 0 ? (
                    <div className="text-sm text-muted-foreground">No ageing details available.</div>
                  ) : (
                    <div className="overflow-auto">
                      <table className="w-full text-sm">
                        <thead className="text-xs text-muted-foreground border-b border-border">
                          <tr>
                            <th className="text-left py-2 pr-3">Brand</th>
                            <th className="text-left py-2 px-3">Model</th>
                            <th className="text-right py-2 px-3">In Stock</th>
                            <th className="text-right py-2 pl-3">Avg Age</th>
                          </tr>
                        </thead>
                        <tbody>
                          {i.topAgedModels.slice(0, 8).map((r) => (
                            <tr key={`${r.brand}-${r.model}`} className="border-b border-border/50">
                              <td className="py-2 pr-3">{r.brand}</td>
                              <td className="py-2 px-3">{r.model}</td>
                              <td className="py-2 px-3 text-right tabular-nums">{r.inStock}</td>
                              <td className="py-2 pl-3 text-right tabular-nums">{r.avgAgeDays ?? "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}

