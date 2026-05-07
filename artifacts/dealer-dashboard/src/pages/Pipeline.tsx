import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useQuery } from "@tanstack/react-query";
import { getPipelineSummary } from "@/lib/serverApi";

const stages = [
  { key: "visitsEvents", label: "Visits/Events", color: "#3b82f6", text: "text-blue-500" },
  { key: "pipeline", label: "Pipeline", color: "#60a5fa", text: "text-sky-500" },
  { key: "booking", label: "Booking", color: "#f59e0b", text: "text-amber-500" },
  { key: "delivered", label: "Delivered", color: "#10b981", text: "text-emerald-500" },
] as const;

export default function Pipeline() {
  const q = useQuery({
    queryKey: ["pipeline-summary"],
    queryFn: getPipelineSummary,
    staleTime: 30_000,
  });

  const totals = (q.data?.totalByStage ?? {}) as Record<string, number | undefined>;
  const vals = stages.map((s) => Number(totals[s.key] ?? 0));
  const totalTop = vals[0] ?? 0;

  const byModelChartData = Object.values(
    (q.data?.byModel ?? [])
      .filter((r) => r.stage === "pipeline" || r.stage === "booking" || r.stage === "delivered")
      .reduce((acc: Record<string, { model: string; pipeline: number; booking: number; delivered: number }>, r) => {
        acc[r.model] ??= { model: r.model, pipeline: 0, booking: 0, delivered: 0 };
        acc[r.model][r.stage as "pipeline" | "booking" | "delivered"] = r.count;
        return acc;
      }, {}),
  )
    .sort((a, b) => b.pipeline - a.pipeline)
    .slice(0, 12);

  return (
    <AppLayout title="Pipeline" subtitle={q.data ? `Source: ${q.data.fileName}` : "Loading…"}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stages.map((stage, i) => {
          const val = vals[i];
          const prev = i > 0 ? vals[i - 1] : null;
          const convRate = prev ? ((val / prev) * 100).toFixed(1) : null;
          const width = totalTop ? (val / totalTop) * 100 : 0;
          return (
            <Card key={stage.key} className="border-card-border bg-card" data-testid={`pipeline-stage-${stage.key}`}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className={cn("text-xs font-semibold uppercase tracking-wider", stage.text)}>{stage.label}</span>
                  {convRate && (
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />
                      {convRate}% from prev
                    </span>
                  )}
                </div>
                <div className="text-3xl font-bold text-foreground mb-3">{val.toLocaleString()}</div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-700"
                    style={{ width: `${width}%`, background: stage.color }}
                  />
                </div>
                <div className="text-xs text-muted-foreground mt-1">{width.toFixed(0)}% of top stage</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Overall Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 pt-2">
              {stages.map((stage, i) => {
                const val = vals[i];
                const width = totalTop ? (val / totalTop) * 100 : 0;
                return (
                  <div key={stage.key} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className={cn("font-semibold", stage.text)}>{stage.label}</span>
                      <span className="text-foreground font-bold">{val.toLocaleString()} records</span>
                    </div>
                    <div className="w-full bg-muted rounded-sm h-7 overflow-hidden">
                      <div className="h-7 rounded-sm flex items-center px-3" style={{ width: `${width}%`, background: stage.color }}>
                        <span className="text-white text-xs font-bold">{width.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Pipeline by Model (Top 12)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={byModelChartData} barGap={2} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-30} textAnchor="end" height={45} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Bar dataKey="pipeline" fill="#60a5fa" radius={[3, 3, 0, 0]} />
                <Bar dataKey="booking" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                <Bar dataKey="delivered" fill="#10b981" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
