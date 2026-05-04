import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dealers } from "@/data/dealers";
import { agents } from "@/data/agents";
import { targets } from "@/data/targets";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ComposedChart, RadialBarChart, RadialBar,
  ReferenceLine,
} from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];

const monthlyRevenue = [
  { month: "Jan", current: 42, previous: 38 },
  { month: "Feb", current: 38, previous: 35 },
  { month: "Mar", current: 48, previous: 41 },
  { month: "Apr", current: 52, previous: 44 },
  { month: "May", current: 58, previous: 48 },
  { month: "Jun", current: 63, previous: 52 },
  { month: "Jul", current: 71, previous: 58 },
  { month: "Aug", current: 65, previous: 62 },
  { month: "Sep", current: 78, previous: 65 },
  { month: "Oct", current: 85, previous: 70 },
  { month: "Nov", current: 72, previous: 68 },
  { month: "Dec", current: 88, previous: 75 },
];

const dealerTrendData = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (13 - i));
  const label = d.toLocaleDateString("en", { month: "short", day: "numeric" });
  return {
    date: label,
    Kathmandu: Math.floor(Math.random() * 8) + 10,
    Pokhara: Math.floor(Math.random() * 5) + 6,
    Lalitpur: Math.floor(Math.random() * 5) + 5,
    Biratnagar: Math.floor(Math.random() * 4) + 4,
  };
});

const modelComparison = [
  { model: "City", m0: 28, m1: 24, m2: 21 },
  { model: "Civic", m0: 19, m1: 21, m2: 18 },
  { model: "HR-V", m0: 22, m1: 18, m2: 20 },
  { model: "CR-V", m0: 12, m1: 14, m2: 11 },
  { model: "WR-V", m0: 25, m1: 20, m2: 22 },
  { model: "Amaze", m0: 30, m1: 25, m2: 23 },
];

const targetComposedData = targets.map(t => ({
  name: t.dealerName.replace("MAW ", ""),
  Target: t.retailTarget,
  Achieved: t.retailMTD,
  Achievement: Math.round((t.retailMTD / t.retailTarget) * 100),
}));

const agentScatterData = agents.map(a => ({
  name: a.name,
  x: a.enquiries,
  y: a.retail,
  z: a.revenue / 1000000,
}));

const radialData = [...dealers]
  .sort((a, b) => (b.achievedMonthly / b.targetMonthly) - (a.achievedMonthly / a.targetMonthly))
  .slice(0, 6)
  .map((d, i) => ({
    name: d.name.replace("MAW ", ""),
    achievement: Math.round((d.achievedMonthly / d.targetMonthly) * 100),
    fill: COLORS[i],
  }));

const enquiryPieData = dealers.map(d => ({ name: d.name.replace("MAW ", ""), value: d.totalEnquiries }));
const retailPieData = dealers.map(d => ({ name: d.name.replace("MAW ", ""), value: d.retail }));

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 text-xs shadow-md">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-muted-foreground">{p.name}:</span>
            <span className="font-medium text-foreground">{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analysis() {
  return (
    <AppLayout title="Analysis" subtitle="Deep-dive charts and performance analytics">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Revenue Trend — Current vs Previous Year (NPR M)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorPrevious" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="current" stroke="#10b981" strokeWidth={2} fill="url(#colorCurrent)" name="Current Year" />
                <Area type="monotone" dataKey="previous" stroke="#3b82f6" strokeWidth={2} fill="url(#colorPrevious)" name="Previous Year" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Daily Enquiry Trend by Dealer (Last 14 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={dealerTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-30} textAnchor="end" height={40} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="Kathmandu" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Pokhara" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Lalitpur" stroke="#f59e0b" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Biratnagar" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Model-wise Sales — 3-Month Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={modelComparison} barGap={2} barCategoryGap="25%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="m0" fill="#10b981" name="This Month" radius={[2, 2, 0, 0]} />
                <Bar dataKey="m1" fill="#3b82f6" name="Last Month" radius={[2, 2, 0, 0]} />
                <Bar dataKey="m2" fill="#8b5cf6" name="2 Months Ago" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Target vs Achieved — All Dealers</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={targetComposedData} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={50} />
                <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" unit="%" domain={[0, 130]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="left" dataKey="Target" fill="#3b82f6" opacity={0.5} name="Target" radius={[2, 2, 0, 0]} />
                <Bar yAxisId="left" dataKey="Achieved" fill="#10b981" name="Achieved" radius={[2, 2, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="Achievement" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 3 }} name="Achievement %" />
                <ReferenceLine yAxisId="right" y={100} stroke="#10b981" strokeDasharray="4 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Share — Enquiries</CardTitle>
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
            <CardTitle className="text-sm font-semibold">Dealer Share — Retail</CardTitle>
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
            <CardTitle className="text-sm font-semibold">Top 6 — Target Achievement %</CardTitle>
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
          <CardTitle className="text-sm font-semibold">Agent Performance — Enquiries vs Retail (bubble size = revenue NPR M)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" dataKey="x" name="Enquiries" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Enquiries", position: "insideBottom", offset: -4, fontSize: 10, fill: "hsl(var(--muted-foreground))" }} height={40} />
              <YAxis type="number" dataKey="y" name="Retail" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Retail", angle: -90, position: "insideLeft", fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
              <ZAxis type="number" dataKey="z" range={[40, 400]} name="Revenue (M)" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-card border border-border rounded-lg p-3 text-xs shadow-md">
                        <p className="font-semibold text-foreground mb-1">{d.name}</p>
                        <p className="text-muted-foreground">Enquiries: <span className="text-foreground font-medium">{d.x}</span></p>
                        <p className="text-muted-foreground">Retail: <span className="text-emerald-500 font-medium">{d.y}</span></p>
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
    </AppLayout>
  );
}
