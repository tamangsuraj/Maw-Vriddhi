import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { targets } from "@/data/targets";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine,
} from "recharts";

const pct = (a: number, t: number) => Math.round((a / t) * 100);

function TargetProgress({ label, achieved, target }: { label: string; achieved: number; target: number }) {
  const p = pct(achieved, target);
  const isGood = p >= 90;
  const isWarn = p >= 70 && p < 90;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px]">
        <span className="text-muted-foreground">{label}</span>
        <span className={cn("font-semibold", isGood ? "text-emerald-500" : isWarn ? "text-amber-500" : "text-red-500")}>{p}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn("h-2 rounded-full transition-all duration-700", isGood ? "bg-emerald-500" : isWarn ? "bg-amber-500" : "bg-red-500")}
          style={{ width: `${Math.min(p, 100)}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground">
        <span>{achieved.toLocaleString()} achieved</span>
        <span>Target: {target.toLocaleString()}</span>
      </div>
    </div>
  );
}

export default function Targets() {
  const chartData = targets.map(t => ({
    name: t.dealerName.replace("MAW ", ""),
    Target: t.retailTarget,
    MTD: t.retailMTD,
    Achievement: pct(t.retailMTD, t.retailTarget),
  }));

  const ytdData = targets.map(t => ({
    name: t.dealerName.replace("MAW ", ""),
    YTD_Target: t.retailYTD,
    YTD_Achieved: t.retailYTD,
  }));

  const totalTarget = targets.reduce((s, t) => s + t.retailTarget, 0);
  const totalMTD = targets.reduce((s, t) => s + t.retailMTD, 0);
  const overallPct = pct(totalMTD, totalTarget);

  return (
    <AppLayout title="Target Tracking" subtitle="MTD and YTD progress against monthly targets">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Overall Achievement</div>
          <div className={cn("text-3xl font-bold", overallPct >= 90 ? "text-emerald-500" : overallPct >= 70 ? "text-amber-500" : "text-red-500")}>
            {overallPct}%
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">MTD retail target</div>
        </Card>
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Dealers On Track</div>
          <div className="text-3xl font-bold text-emerald-500">{targets.filter(t => pct(t.retailMTD, t.retailTarget) >= 90).length}</div>
          <div className="text-xs text-muted-foreground">of {targets.length} dealers</div>
        </Card>
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Below Target</div>
          <div className="text-3xl font-bold text-red-500">{targets.filter(t => pct(t.retailMTD, t.retailTarget) < 70).length}</div>
          <div className="text-xs text-muted-foreground">dealers need attention</div>
        </Card>
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">MTD Total Retail</div>
          <div className="text-3xl font-bold text-foreground">{totalMTD}</div>
          <div className="text-xs text-muted-foreground">of {totalTarget} target</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">MTD Retail — Target vs Achieved</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} barGap={4} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Target" fill="#3b82f6" radius={[3, 3, 0, 0]} opacity={0.6} />
                <Bar dataKey="MTD" fill="#10b981" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Achievement % by Dealer</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} barCategoryGap="40%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" domain={[0, 120]} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} formatter={(v) => [`${v}%`, "Achievement"]} />
                <ReferenceLine y={100} stroke="#10b981" strokeDasharray="5 5" label={{ value: "100%", position: "right", fontSize: 10, fill: "#10b981" }} />
                <ReferenceLine y={70} stroke="#f59e0b" strokeDasharray="5 5" label={{ value: "70%", position: "right", fontSize: 10, fill: "#f59e0b" }} />
                <Bar dataKey="Achievement" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, i) => (
                    <rect
                      key={i}
                      fill={entry.Achievement >= 90 ? "#10b981" : entry.Achievement >= 70 ? "#f59e0b" : "#ef4444"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {targets.map(t => (
          <Card key={t.dealerId} className="border-card-border bg-card" data-testid={`target-dealer-${t.dealerId}`}>
            <CardHeader className="pb-2 pt-4 px-5">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">{t.dealerName.replace("MAW ", "")}</CardTitle>
                <span className={cn(
                  "text-xs font-bold px-2 py-0.5 rounded",
                  pct(t.retailMTD, t.retailTarget) >= 90 ? "bg-emerald-500/15 text-emerald-500" :
                  pct(t.retailMTD, t.retailTarget) >= 70 ? "bg-amber-500/15 text-amber-500" :
                  "bg-red-500/15 text-red-500"
                )}>
                  {pct(t.retailMTD, t.retailTarget)}% MTD
                </span>
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-4 space-y-3">
              <TargetProgress label="Enquiries" achieved={t.enquiryMTD} target={t.enquiryTarget} />
              <TargetProgress label="Bookings" achieved={t.bookingMTD} target={t.bookingTarget} />
              <TargetProgress label="Retail" achieved={t.retailMTD} target={t.retailTarget} />
              <TargetProgress label="Revenue (NPR)" achieved={t.revenueMTD} target={t.revenueTarget} />
            </CardContent>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
}
