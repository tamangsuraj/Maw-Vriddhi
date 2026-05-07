import { AppLayout } from "@/components/layout/AppLayout";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getDailyReportSummary } from "@/lib/serverApi";
import { useMemo, useRef, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ShoppingCart, TrendingUp } from "lucide-react";
import { ExportPdfButton } from "@/components/common/ExportPdfButton";

function sum(vals: (number | null | undefined)[]) {
  const v = vals.filter((n): n is number => typeof n === "number" && Number.isFinite(n));
  return v.length ? v.reduce((a, b) => a + b, 0) : null;
}

export default function DailyReport() {
  const q = useQuery({
    queryKey: ["daily-report-summary"],
    queryFn: getDailyReportSummary,
    staleTime: 60_000,
  });

  const [metric, setMetric] = useState<"bookingTotal" | "retailTotal">("bookingTotal");
  const [dealer, setDealer] = useState<string>("all");
  const contentRef = useRef<HTMLDivElement>(null);

  const dealers = useMemo(() => {
    const set = new Set<string>();
    for (const r of q.data?.dealerRows ?? []) set.add(r.dealer);
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [q.data]);

  const daySeries = useMemo(() => {
    const days = q.data?.days ?? [];
    if (dealer === "all") return days;
    // compute by day from dealerRows
    const rows = (q.data?.dealerRows ?? []).filter((r) => r.dealer === dealer);
    const map = new Map<string, any>();
    for (const r of rows) {
      const cur = map.get(r.dayLabel) ?? { dayLabel: r.dayLabel, dayNumber: null, bookingTotal: 0, retailTotal: 0 };
      cur.bookingTotal += r.bookingTotal ?? 0;
      cur.retailTotal += r.retailTotal ?? 0;
      map.set(r.dayLabel, cur);
    }
    return days.map((d) => ({ ...d, ...(map.get(d.dayLabel) ?? {}) }));
  }, [q.data, dealer]);

  const totals = useMemo(() => {
    const days = daySeries;
    return {
      booking: sum(days.map((d) => d.bookingTotal)),
      retail: sum(days.map((d) => d.retailTotal)),
    };
  }, [daySeries]);

  const topDealers = useMemo(() => {
    const rows = q.data?.dealerRows ?? [];
    const byDealer = new Map<string, { dealer: string; booking: number; retail: number }>();
    for (const r of rows) {
      const cur = byDealer.get(r.dealer) ?? { dealer: r.dealer, booking: 0, retail: 0 };
      cur.booking += r.bookingTotal ?? 0;
      cur.retail += r.retailTotal ?? 0;
      byDealer.set(r.dealer, cur);
    }
    const all = Array.from(byDealer.values());
    all.sort((a, b) => (metric === "bookingTotal" ? b.booking - a.booking : b.retail - a.retail));
    return all.slice(0, 10).map((d) => ({ dealer: d.dealer, booking: d.booking, retail: d.retail }));
  }, [q.data, metric]);

  return (
    <AppLayout title="Daily Report" subtitle={q.data ? `Source: ${q.data.fileName}` : "Loading…"}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <button
            className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
              metric === "bookingTotal" ? "text-white bg-brand-gradient border-transparent" : "text-muted-foreground bg-secondary border-secondary-border hover:bg-muted"
            }`}
            onClick={() => setMetric("bookingTotal")}
            type="button"
          >
            Bookings
          </button>
          <button
            className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
              metric === "retailTotal" ? "text-white bg-brand-gradient border-transparent" : "text-muted-foreground bg-secondary border-secondary-border hover:bg-muted"
            }`}
            onClick={() => setMetric("retailTotal")}
            type="button"
          >
            Retails
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Dealer</span>
          <select value={dealer} onChange={(e) => setDealer(e.target.value)} className="bg-white border border-border rounded-md px-2 py-1 text-xs">
            {dealers.map((d) => (
              <option key={d} value={d}>
                {d === "all" ? "All Dealers" : d}
              </option>
            ))}
          </select>
        </div>
        <ExportPdfButton
          targetRef={contentRef}
          filename={`MAW_Vriddhi_Daily_Report_${dealer === "all" ? "AllDealers" : dealer}.pdf`}
          title={`MAW Vriddhi — Daily Report · ${dealer === "all" ? "All Dealers" : dealer}`}
        />
      </div>

      <div ref={contentRef}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Total Bookings"
          value={totals.booking !== null ? totals.booking.toLocaleString() : "Data not available"}
          subValue="Sum across selected days"
          icon={<ShoppingCart className="w-4 h-4" />}
          variant="warning"
        />
        <KpiCard
          label="Total Retails"
          value={totals.retail !== null ? totals.retail.toLocaleString() : "Data not available"}
          subValue="Sum across selected days"
          icon={<TrendingUp className="w-4 h-4" />}
          variant="default"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Day-wise Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {daySeries.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available.</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={daySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="dayLabel" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-20} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="bookingTotal" stroke="#8431A5" strokeWidth={2} dot={{ r: 2 }} name="Bookings" />
                  <Line type="monotone" dataKey="retailTotal" stroke="#CF1079" strokeWidth={2} dot={{ r: 2 }} name="Retails" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Top Dealers (Total)</CardTitle>
          </CardHeader>
          <CardContent>
            {topDealers.length === 0 ? (
              <div className="text-sm text-muted-foreground">Data not available.</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={topDealers} barGap={4} barCategoryGap="35%">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="dealer" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={70} />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey={metric === "bookingTotal" ? "booking" : "retail"} fill="#314CDC" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
      </div>
    </AppLayout>
  );
}

