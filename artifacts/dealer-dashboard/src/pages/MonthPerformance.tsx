import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDataFiles, getMonthPerformanceSummary } from "@/lib/serverApi";
import { LineChart, Line, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";

export default function MonthPerformance() {
  const filesQuery = useQuery({
    queryKey: ["data-files"],
    queryFn: getDataFiles,
    staleTime: 30_000,
  });

  const monthFiles = useMemo(() => {
    const files = filesQuery.data?.files ?? [];
    return files.filter((f) => f.kind === "month-performance");
  }, [filesQuery.data]);

  const latest = useMemo(() => {
    return monthFiles.slice().sort((a, b) => b.mtimeMs - a.mtimeMs)[0] ?? null;
  }, [monthFiles]);

  const [product, setProduct] = useState<string>(() => latest?.product ?? "nammi");
  const [month, setMonth] = useState<string>(() => latest?.month ?? "");

  const availableProducts = useMemo(() => {
    const set = new Set(monthFiles.map((f) => f.product).filter(Boolean) as string[]);
    return Array.from(set).sort();
  }, [monthFiles]);

  const availableMonths = useMemo(() => {
    const set = new Set(monthFiles.map((f) => f.month).filter(Boolean) as string[]);
    return Array.from(set).sort();
  }, [monthFiles]);

  const summaryQuery = useQuery({
    queryKey: ["month-performance-summary", product, month],
    queryFn: () => getMonthPerformanceSummary({ product, month }),
    enabled: !!product && !!month,
    staleTime: 30_000,
  });

  const trend = (summaryQuery.data?.dailyTrend ?? []).map((d) => ({
    day: d.day,
    enquiries: d.enquiries ?? 0,
    bookings: d.bookings ?? 0,
    retail: d.retail ?? 0,
  }));

  return (
    <AppLayout title="Month Performance" subtitle={summaryQuery.data ? summaryQuery.data.monthLabel : "Select product and month"}>
      <Card className="border-card-border bg-card mb-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Report Selector</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 items-center text-sm">
            <label className="text-muted-foreground">Product</label>
            <select
              className="bg-background border border-border rounded-md px-2 py-1"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              {availableProducts.map((p) => (
                <option key={p} value={p}>
                  {p.toUpperCase()}
                </option>
              ))}
            </select>

            <label className="text-muted-foreground ml-2">Month</label>
            <select
              className="bg-background border border-border rounded-md px-2 py-1"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            {summaryQuery.data?.warnings?.length ? (
              <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 border-0">
                {summaryQuery.data.warnings.length} warning(s)
              </Badge>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Daily Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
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
            <CardTitle className="text-sm font-semibold">Month-to-date Totals (from Excel summary sheet)</CardTitle>
          </CardHeader>
          <CardContent>
            {summaryQuery.data ? (
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between border border-border/60 rounded-md px-3 py-2">
                  <span className="text-muted-foreground">Enquiries</span>
                  <span className="font-semibold tabular-nums">{summaryQuery.data.totals.enquiries ?? "—"}</span>
                </div>
                <div className="flex justify-between border border-border/60 rounded-md px-3 py-2">
                  <span className="text-muted-foreground">Test Drives</span>
                  <span className="font-semibold tabular-nums">{summaryQuery.data.totals.testDrives ?? "—"}</span>
                </div>
                <div className="flex justify-between border border-border/60 rounded-md px-3 py-2">
                  <span className="text-muted-foreground">Month Booking</span>
                  <span className="font-semibold tabular-nums">{summaryQuery.data.totals.monthBooking ?? "—"}</span>
                </div>
                <div className="flex justify-between border border-border/60 rounded-md px-3 py-2">
                  <span className="text-muted-foreground">Full Booking</span>
                  <span className="font-semibold tabular-nums">{summaryQuery.data.totals.fullBooking ?? "—"}</span>
                </div>
                <div className="flex justify-between border border-border/60 rounded-md px-3 py-2 col-span-2">
                  <span className="text-muted-foreground">Retail</span>
                  <span className="font-semibold tabular-nums">{summaryQuery.data.totals.retail ?? "—"}</span>
                </div>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">Data not available.</div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Dealer-wise Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground border-b border-border">
                <tr>
                  <th className="text-left py-2 pr-3">Dealer</th>
                  <th className="text-right py-2 px-3">Enquiries</th>
                  <th className="text-right py-2 px-3">Test Drives</th>
                  <th className="text-right py-2 px-3">Month Booking</th>
                  <th className="text-right py-2 px-3">Full Booking</th>
                  <th className="text-right py-2 pl-3">Retail</th>
                </tr>
              </thead>
              <tbody>
                {(summaryQuery.data?.dealerTotals ?? [])
                  .slice()
                  .sort((a, b) => (b.retail ?? 0) - (a.retail ?? 0))
                  .map((d) => (
                    <tr key={d.dealer} className="border-b border-border/50">
                      <td className="py-2 pr-3 whitespace-nowrap">{d.dealer}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{d.enquiries ?? "—"}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{d.testDrives ?? "—"}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{d.monthBooking ?? "—"}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{d.fullBooking ?? "—"}</td>
                      <td className="py-2 pl-3 text-right tabular-nums">{d.retail ?? "—"}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}

