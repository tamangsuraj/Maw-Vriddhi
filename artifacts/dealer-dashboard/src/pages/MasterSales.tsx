import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { useQuery } from "@tanstack/react-query";
import { getMasterSalesSummary } from "@/lib/serverApi";
import { BarChart, Bar, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, LineChart, Line } from "recharts";
import { Target, TrendingUp } from "lucide-react";

function fmt(n: number | null) {
  return typeof n === "number" ? n.toLocaleString() : null;
}

export default function MasterSales() {
  const summaryQuery = useQuery({
    queryKey: ["master-sales-summary"],
    queryFn: () => getMasterSalesSummary(),
    staleTime: 30_000,
  });

  const s = summaryQuery.data ?? null;
  const totalAch = s?.totalAchievement ?? null;
  const totalTarget = s?.totalTarget ?? null;
  const achievementPct =
    typeof totalTarget === "number" && totalTarget > 0 && typeof totalAch === "number"
      ? (totalAch / totalTarget) * 100
      : null;

  return (
    <AppLayout title="Master Sales" subtitle={s ? `Source: ${s.fileName}` : "Loading…"}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Total Achievement"
          value={fmt(totalAch) ?? "Data not available"}
          subValue="Sum of ACH across all dealers/models/months"
          icon={<TrendingUp className="w-4 h-4" />}
          variant="default"
        />
        <KpiCard
          label="Total Target"
          value={fmt(totalTarget) ?? "Data not available"}
          subValue="Sum of targets across all dealers/models/months"
          icon={<Target className="w-4 h-4" />}
          variant="warning"
        />
        <KpiCard
          label="Achievement %"
          value={typeof achievementPct === "number" ? `${achievementPct.toFixed(1)}%` : "Data not available"}
          subValue="Achievement ÷ Target"
          icon={<Target className="w-4 h-4" />}
          variant="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Monthly Trend — Target vs Achievement</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={s?.byMonth ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2 }} name="Target" />
                <Line type="monotone" dataKey="achievement" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} name="Achievement" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Top Models — Achievement</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={[...(s?.byModel ?? [])]
                  .filter((m) => typeof m.achievement === "number")
                  .sort((a, b) => (b.achievement ?? 0) - (a.achievement ?? 0))
                  .slice(0, 10)}
                barGap={2}
                barCategoryGap="25%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="achievement" fill="#10b981" name="Achievement" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Dealer Performance (Achievement)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground border-b border-border">
                <tr>
                  <th className="text-left py-2 pr-3">Dealer</th>
                  <th className="text-right py-2 px-3">Target</th>
                  <th className="text-right py-2 px-3">Achievement</th>
                  <th className="text-right py-2 pl-3">Ach %</th>
                </tr>
              </thead>
              <tbody>
                {(s?.byDealer ?? [])
                  .slice()
                  .sort((a, b) => (b.achievement ?? 0) - (a.achievement ?? 0))
                  .map((d) => {
                    const pct =
                      typeof d.target === "number" && d.target > 0 && typeof d.achievement === "number"
                        ? (d.achievement / d.target) * 100
                        : null;
                    return (
                      <tr key={d.dealer} className="border-b border-border/50">
                        <td className="py-2 pr-3 whitespace-nowrap">{d.dealer}</td>
                        <td className="py-2 px-3 text-right tabular-nums">{fmt(d.target)}</td>
                        <td className="py-2 px-3 text-right tabular-nums">{fmt(d.achievement)}</td>
                        <td className="py-2 pl-3 text-right tabular-nums">{pct === null ? "—" : `${pct.toFixed(1)}%`}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}

