import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileDown, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { exportElementAsPDF } from "@/lib/exportPDF";
import { dealers } from "@/data/dealers";
import { agents } from "@/data/agents";
import { targets } from "@/data/targets";
import { monthlyPerformance, modelMonthly, dealerYTD } from "@/data/monthlyData";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ComposedChart, RadialBarChart, RadialBar,
  ReferenceLine,
} from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];

const monthlyTargetAch = monthlyPerformance.map(m => ({
  month: m.month,
  Target: m.target,
  Achieved: m.achieved,
  "Ach %": Math.round(m.achievementPct),
}));

const revenueData = monthlyPerformance.map(m => ({
  month: m.month,
  "Collected (NPR M)": m.revenueCollected,
  "Target (NPR M)": m.revenueTarget,
}));

const modelComparisonData = modelMonthly.slice(-3).reverse().map((m, i) => ({
  month: m.nepaliMonth,
  "NAMMI Box E3": m.nammiE3Ach,
  "NAMMI VIGO E2+": m.nammiE2PlusAch,
  "SERES": m.seresAch,
}));

const targetComposedData = targets.map(t => ({
  name: t.dealerName.replace(" Motors", "").replace(" Automobiles", "").replace(" Brothers", "").replace(" Enterprise", "").replace(" Autocorp", "").replace(" Auto Mart", "").replace(" Automotives", ""),
  Target: t.retailTarget,
  Achieved: t.retailMTD,
  "Ach %": t.retailTarget > 0 ? Math.round((t.retailMTD / t.retailTarget) * 100) : 0,
}));

const agentScatterData = agents.map(a => ({
  name: a.name,
  x: a.enquiries,
  y: a.retail,
  z: a.revenue / 1000000,
}));

const radialData = [...dealers]
  .filter(d => d.targetMonthly > 0)
  .sort((a, b) => (b.achievedMonthly / b.targetMonthly) - (a.achievedMonthly / a.targetMonthly))
  .slice(0, 6)
  .map((d, i) => ({
    name: d.name.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "").replace(" Motors", "").replace(" Automobiles", "").replace(" Auto Mart", "").replace(" Automotives", ""),
    achievement: Math.round((d.achievedMonthly / d.targetMonthly) * 100),
    fill: COLORS[i],
  }));

const enquiryPieData = dealers
  .filter(d => d.totalEnquiries > 0)
  .map(d => ({
    name: d.name.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "").replace(" Motors", "").replace(" Automobiles", "").replace(" Auto Mart", "").replace(" Automotives", ""),
    value: d.totalEnquiries,
  }));

const retailPieData = dealers
  .filter(d => d.retail > 0)
  .map(d => ({
    name: d.name.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "").replace(" Motors", "").replace(" Automobiles", "").replace(" Auto Mart", "").replace(" Automotives", ""),
    value: d.retail,
  }));

const dealerYTDChart = dealerYTD.map(d => ({
  dealer: d.dealer,
  Target: d.totalTarget,
  Achieved: d.totalAch,
  "Ach %": Math.round(d.achPct),
}));

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 text-xs shadow-md">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-muted-foreground">{p.name}:</span>
            <span className="font-medium text-foreground">{p.value}{p.name.includes("%") ? "%" : ""}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analysis() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const handleExportPDF = async () => {
    if (!contentRef.current) return;
    setExporting(true);
    try {
      await exportElementAsPDF(
        contentRef.current,
        "MAW_Nepal_Analysis_FY2082-83.pdf",
        "MAW Nepal — Analysis Report · FY 2082-83"
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <AppLayout title="Analysis" subtitle="FY 2082-83 — Deep-dive performance analytics">
      <div className="flex justify-end mb-4">
        <Button
          size="sm"
          className="gap-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
          onClick={handleExportPDF}
          disabled={exporting}
        >
          {exporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileDown className="w-3.5 h-3.5" />}
          {exporting ? "Exporting…" : "Export PDF"}
        </Button>
      </div>
      <div ref={contentRef}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Monthly Target vs Achievement — FY 2082-83 (Units)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={monthlyTargetAch}>
                <defs>
                  <linearGradient id="gradAch" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" unit="%" domain={[0, 160]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="left" dataKey="Target" fill="#3b82f6" opacity={0.5} name="Target" radius={[2, 2, 0, 0]} />
                <Bar yAxisId="left" dataKey="Achieved" fill="#10b981" name="Achieved" radius={[2, 2, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="Ach %" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 3 }} name="Ach %" />
                <ReferenceLine yAxisId="right" y={100} stroke="#10b981" strokeDasharray="4 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Monthly Revenue Collection vs Target — FY 2082-83 (NPR M)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="Collected (NPR M)" stroke="#10b981" strokeWidth={2} fill="url(#colorCollected)" name="Collected" />
                <Area type="monotone" dataKey="Target (NPR M)" stroke="#3b82f6" strokeWidth={2} fill="url(#colorTarget)" name="Target" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Model-wise Retail — Last 3 Months (Units)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={modelComparisonData} barGap={2} barCategoryGap="25%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="NAMMI Box E3" fill="#10b981" radius={[2, 2, 0, 0]} />
                <Bar dataKey="NAMMI VIGO E2+" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                <Bar dataKey="SERES" fill="#8b5cf6" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer YTD Target vs Achievement (Through Chaitra)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={dealerYTDChart} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="dealer" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-20} textAnchor="end" height={45} />
                <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" unit="%" domain={[0, 130]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="left" dataKey="Target" fill="#3b82f6" opacity={0.5} radius={[2, 2, 0, 0]} />
                <Bar yAxisId="left" dataKey="Achieved" fill="#10b981" radius={[2, 2, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="Ach %" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 3 }} name="Ach %" />
                <ReferenceLine yAxisId="right" y={100} stroke="#10b981" strokeDasharray="4 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Share — Baisakh Enquiries</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={enquiryPieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                  {enquiryPieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 9 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Share — Baisakh Retail</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={retailPieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                  {retailPieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 9 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Top 6 Dealers — Target Achievement %</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart cx="50%" cy="50%" innerRadius={20} outerRadius={80} data={radialData} startAngle={180} endAngle={-180}>
                <RadialBar dataKey="achievement" cornerRadius={4} label={{ position: "insideStart", fill: "#fff", fontSize: 9 }} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 11 }} formatter={(v) => [`${v}%`, "Achievement"]} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Agent Performance — Enquiries vs Delivered (bubble size = revenue NPR M)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" dataKey="x" name="Enquiries" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Pipeline Enquiries", position: "insideBottom", offset: -4, fontSize: 10, fill: "hsl(var(--muted-foreground))" }} height={40} />
              <YAxis type="number" dataKey="y" name="Delivered" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Total Delivered", angle: -90, position: "insideLeft", fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
              <ZAxis type="number" dataKey="z" range={[40, 500]} name="Revenue (NPR M)" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-card border border-border rounded-lg p-3 text-xs shadow-md">
                        <p className="font-semibold text-foreground mb-1">{d.name}</p>
                        <p className="text-muted-foreground">Pipeline: <span className="text-foreground font-medium">{d.x}</span></p>
                        <p className="text-muted-foreground">Delivered: <span className="text-emerald-500 font-medium">{d.y}</span></p>
                        <p className="text-muted-foreground">Revenue: <span className="text-foreground font-medium">NPR {d.z.toFixed(1)}M</span></p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Scatter data={agentScatterData} fill="#10b981" fillOpacity={0.7} />
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      </div>
    </AppLayout>
  );
}
