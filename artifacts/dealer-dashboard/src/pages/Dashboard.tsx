import { AppLayout } from "@/components/layout/AppLayout";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { dealers } from "@/data/dealers";
import { dailyReports, getDailyTrend } from "@/data/dailyReports";
import { targets } from "@/data/targets";
import { stock } from "@/data/stock";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users, TrendingUp, ShoppingCart, Package, DollarSign, Percent, Target,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];

const fmtCurrency = (n: number) => `NPR ${(n / 1000000).toFixed(1)}M`;

const modelSalesData = [
  { model: "City", thisMonth: 28, lastMonth: 24 },
  { model: "Civic", thisMonth: 19, lastMonth: 21 },
  { model: "HR-V", thisMonth: 22, lastMonth: 18 },
  { model: "CR-V", thisMonth: 12, lastMonth: 14 },
  { model: "WR-V", thisMonth: 25, lastMonth: 20 },
  { model: "Amaze", thisMonth: 30, lastMonth: 25 },
];

const funnelData = [
  { stage: "Enquiries", count: 1409, fill: "#3b82f6" },
  { stage: "Test Drives", count: 567, fill: "#8b5cf6" },
  { stage: "Bookings", count: 349, fill: "#f59e0b" },
  { stage: "Retail", count: 256, fill: "#10b981" },
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

  const trend = getDailyTrend();
  const totalEnquiries = dealers.reduce((s, d) => s + d.totalEnquiries, 0);
  const totalBookings = dealers.reduce((s, d) => s + d.bookings, 0);
  const totalRetail = dealers.reduce((s, d) => s + d.retail, 0);
  const conversionRate = ((totalRetail / totalEnquiries) * 100).toFixed(1);
  const totalRevenue = dailyReports.reduce((s, r) => s + r.revenue, 0);
  const totalStock = stock.reduce((s, st) => s + st.availableUnits, 0);
  const totalTarget = targets.reduce((s, t) => s + t.retailTarget, 0);
  const targetAchievement = ((totalRetail / totalTarget) * 100).toFixed(1);

  const pieData = dealers.map(d => ({ name: d.name.replace("MAW ", ""), value: d.retail }));
  const topDealers = [...dealers].sort((a, b) => b.retail - a.retail).slice(0, 4);
  const lowDealers = [...dealers].sort((a, b) => (a.achievedMonthly / a.targetMonthly) - (b.achievedMonthly / b.targetMonthly)).slice(0, 3);

  return (
    <AppLayout title="Dashboard" subtitle="MAW Nepal — Sales Overview">
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-lg" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KpiCard label="Total Enquiries" value={totalEnquiries.toLocaleString()} subValue="MTD across all dealers" trend={8.4} trendLabel="vs last month" icon={<Users className="w-4 h-4" />} variant="default" />
          <KpiCard label="Total Bookings" value={totalBookings.toLocaleString()} subValue="MTD confirmed" trend={5.2} trendLabel="vs last month" icon={<ShoppingCart className="w-4 h-4" />} variant="success" />
          <KpiCard label="Total Retail" value={totalRetail.toLocaleString()} subValue="Units delivered MTD" trend={-2.1} trendLabel="vs last month" icon={<TrendingUp className="w-4 h-4" />} variant="danger" />
          <KpiCard label="Conversion Rate" value={`${conversionRate}%`} subValue="Enquiry to retail" trend={0.3} trendLabel="vs last month" icon={<Percent className="w-4 h-4" />} variant="warning" />
          <KpiCard label="Total Revenue" value={fmtCurrency(totalRevenue)} subValue="NPR from deliveries MTD" trend={6.8} trendLabel="vs last month" icon={<DollarSign className="w-4 h-4" />} variant="success" />
          <KpiCard label="Stock Available" value={totalStock.toLocaleString()} subValue="Units in inventory" trend={-4.5} trendLabel="vs last month" icon={<Package className="w-4 h-4" />} variant="warning" />
          <KpiCard label="Target Achievement" value={`${targetAchievement}%`} subValue="Retail vs monthly target" trend={1.2} trendLabel="vs last month" icon={<Target className="w-4 h-4" />} variant={parseFloat(targetAchievement) >= 90 ? "success" : parseFloat(targetAchievement) >= 70 ? "warning" : "danger"} />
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
                <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="enquiries" stroke="#3b82f6" strokeWidth={2} dot={false} name="Enquiries" />
                <Line type="monotone" dataKey="bookings" stroke="#f59e0b" strokeWidth={2} dot={false} name="Bookings" />
                <Line type="monotone" dataKey="retail" stroke="#10b981" strokeWidth={2} dot={false} name="Retail" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Model-wise Retail — This Month vs Last Month</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={modelSalesData} barGap={2} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="thisMonth" fill="#10b981" name="This Month" radius={[3, 3, 0, 0]} />
                <Bar dataKey="lastMonth" fill="#3b82f6" name="Last Month" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Contribution %</CardTitle>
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
            <CardTitle className="text-sm font-semibold">Sales Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 pt-2">
              {funnelData.map((stage, i) => (
                <div key={stage.stage} className="space-y-1" data-testid={`funnel-stage-${stage.stage.toLowerCase()}`}>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-medium">{stage.stage}</span>
                    <span className="font-semibold text-foreground">{stage.count.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-5 overflow-hidden">
                    <div
                      className="h-5 rounded-full transition-all duration-700 flex items-center justify-end pr-2"
                      style={{ width: `${(stage.count / funnelData[0].count) * 100}%`, background: stage.fill }}
                    >
                      <span className="text-white text-[10px] font-bold">{((stage.count / funnelData[0].count) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                  {i < funnelData.length - 1 && (
                    <div className="text-[10px] text-muted-foreground text-right">
                      {((funnelData[i + 1].count / stage.count) * 100).toFixed(0)}% converted
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Card className="border-card-border bg-card p-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Top Performers</div>
            <div className="space-y-2">
              {topDealers.map((d, i) => (
                <div key={d.id} className="flex items-center justify-between" data-testid={`top-dealer-${d.id}`}>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                    <span className="text-xs text-foreground truncate max-w-[110px]">{d.name.replace("MAW ", "")}</span>
                  </div>
                  <Badge variant="secondary" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-0">{d.retail} units</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card className="border-card-border bg-card p-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Below Target</div>
            <div className="space-y-2">
              {lowDealers.map(d => (
                <div key={d.id} className="flex items-center justify-between" data-testid={`low-dealer-${d.id}`}>
                  <span className="text-xs text-foreground truncate max-w-[120px]">{d.name.replace("MAW ", "")}</span>
                  <Badge variant="secondary" className="text-[10px] bg-red-500/10 text-red-500 border-0">{((d.achievedMonthly / d.targetMonthly) * 100).toFixed(0)}%</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
