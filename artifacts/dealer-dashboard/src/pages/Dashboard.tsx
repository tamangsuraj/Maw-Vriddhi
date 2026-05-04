import { AppLayout } from "@/components/layout/AppLayout";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { dealers } from "@/data/dealers";
import { dailyReports, getDailyTrend } from "@/data/dailyReports";
import { targets } from "@/data/targets";
import { stock } from "@/data/stock";
import { modelMonthly, pipelineFunnel } from "@/data/monthlyData";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users, TrendingUp, ShoppingCart, Package, DollarSign, Percent, Target, FileDown, Loader2,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect, useRef } from "react";
import { exportElementAsPDF } from "@/lib/exportPDF";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4", "#ec4899", "#84cc16"];

const fmtCurrency = (n: number) => `NPR ${(n / 1000000).toFixed(1)}M`;

const baisakh = modelMonthly[modelMonthly.length - 1];
const chaitra = modelMonthly[modelMonthly.length - 2];

const modelSalesData = [
  { model: "NAMMI Box E3",  thisMonth: baisakh.nammiE3Ach,     lastMonth: chaitra.nammiE3Ach },
  { model: "NAMMI VIGO E2+",thisMonth: baisakh.nammiE2PlusAch, lastMonth: chaitra.nammiE2PlusAch },
  { model: "SERES",         thisMonth: baisakh.seresAch,       lastMonth: chaitra.seresAch },
  { model: "Hunter",        thisMonth: baisakh.hunterAch,      lastMonth: chaitra.hunterAch },
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

  const handleExportPDF = async () => {
    if (!contentRef.current) return;
    setExporting(true);
    try {
      await exportElementAsPDF(
        contentRef.current,
        "MAW_Nepal_Dashboard_Baisakh2083.pdf",
        "MAW Nepal — Dashboard · Baisakh 2083"
      );
    } finally {
      setExporting(false);
    }
  };

  const trend = getDailyTrend();
  const totalEnquiries = dealers.reduce((s, d) => s + d.totalEnquiries, 0);
  const totalBookings = dealers.reduce((s, d) => s + d.bookings, 0);
  const totalRetail = dealers.reduce((s, d) => s + d.retail, 0);
  const conversionRate = totalEnquiries > 0 ? ((totalRetail / totalEnquiries) * 100).toFixed(1) : "0.0";
  const totalRevenue = dailyReports.reduce((s, r) => s + r.revenue, 0);
  const totalStock = stock.reduce((s, st) => s + st.availableUnits, 0);
  const totalTarget = targets.reduce((s, t) => s + t.retailTarget, 0);
  const targetAchievement = totalTarget > 0 ? ((totalRetail / totalTarget) * 100).toFixed(1) : "0.0";

  const pieData = dealers
    .filter(d => d.retail > 0)
    .map(d => ({
      name: d.name.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "").replace(" Motors", "").replace(" Automobiles", "").replace(" Auto Mart", "").replace(" Automotives", ""),
      value: d.retail,
    }));
  const topDealers = [...dealers].sort((a, b) => b.retail - a.retail).slice(0, 4);
  const lowDealers = [...dealers]
    .filter(d => d.targetMonthly > 0)
    .sort((a, b) => (a.achievedMonthly / a.targetMonthly) - (b.achievedMonthly / b.targetMonthly))
    .slice(0, 3);

  return (
    <AppLayout title="Dashboard" subtitle="MAW Nepal — Baisakh 2083 Sales Overview">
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
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-lg" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KpiCard label="Total Enquiries" value={totalEnquiries.toLocaleString()} subValue="Baisakh MTD — all dealers" trend={8.4} trendLabel="vs Chaitra" icon={<Users className="w-4 h-4" />} variant="default" />
          <KpiCard label="Total Bookings" value={totalBookings.toLocaleString()} subValue="Baisakh MTD confirmed" trend={5.2} trendLabel="vs Chaitra" icon={<ShoppingCart className="w-4 h-4" />} variant="success" />
          <KpiCard label="Total Retail" value={totalRetail.toLocaleString()} subValue="Units delivered Baisakh MTD" trend={-40.2} trendLabel="vs Chaitra (107)" icon={<TrendingUp className="w-4 h-4" />} variant="danger" />
          <KpiCard label="Conversion Rate" value={`${conversionRate}%`} subValue="Enquiry → Retail" trend={0.3} trendLabel="vs Chaitra" icon={<Percent className="w-4 h-4" />} variant="warning" />
          <KpiCard label="MTD Revenue" value={fmtCurrency(totalRevenue)} subValue="NPR from deliveries" trend={6.8} trendLabel="vs Chaitra" icon={<DollarSign className="w-4 h-4" />} variant="success" />
          <KpiCard label="Stock Available" value={totalStock.toLocaleString()} subValue="Units in inventory" trend={-4.5} trendLabel="vs last month" icon={<Package className="w-4 h-4" />} variant="warning" />
          <KpiCard label="Target Achievement" value={`${targetAchievement}%`} subValue="Retail vs Baisakh target (101)" trend={1.2} trendLabel="vs Chaitra" icon={<Target className="w-4 h-4" />} variant={parseFloat(targetAchievement) >= 90 ? "success" : parseFloat(targetAchievement) >= 70 ? "warning" : "danger"} />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Baisakh Daily Trend — Enquiries, Bookings, Retail</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={40} />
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
            <CardTitle className="text-sm font-semibold">Model-wise Retail — Baisakh vs Chaitra (Units)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={modelSalesData} barGap={2} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={45} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="thisMonth" fill="#10b981" name="Baisakh MTD" radius={[3, 3, 0, 0]} />
                <Bar dataKey="lastMonth" fill="#3b82f6" name="Chaitra" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer Retail Contribution — Baisakh MTD</CardTitle>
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
            <CardTitle className="text-sm font-semibold">Sales Funnel — FY 2082-83 YTD</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 pt-2">
              {pipelineFunnel.map((stage, i) => (
                <div key={stage.stage} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-medium">{stage.stage}</span>
                    <span className="font-semibold text-foreground">{stage.count.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-5 overflow-hidden">
                    <div
                      className="h-5 rounded-full transition-all duration-700 flex items-center justify-end pr-2"
                      style={{ width: `${(stage.count / pipelineFunnel[0].count) * 100}%`, background: stage.fill }}
                    >
                      <span className="text-white text-[10px] font-bold">{((stage.count / pipelineFunnel[0].count) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                  {i < pipelineFunnel.length - 2 && (
                    <div className="text-[10px] text-muted-foreground text-right">
                      {((pipelineFunnel[i + 1].count / stage.count) * 100).toFixed(0)}% → next stage
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Card className="border-card-border bg-card p-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Top Performers — Baisakh</div>
            <div className="space-y-2">
              {topDealers.map((d, i) => (
                <div key={d.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                    <span className="text-xs text-foreground truncate max-w-[110px]">{d.name.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "")}</span>
                  </div>
                  <Badge variant="secondary" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-0">{d.retail} units</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card className="border-card-border bg-card p-4">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Below Target — Baisakh</div>
            <div className="space-y-2">
              {lowDealers.map(d => (
                <div key={d.id} className="flex items-center justify-between">
                  <span className="text-xs text-foreground truncate max-w-[120px]">{d.name.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "")}</span>
                  <Badge variant="secondary" className="text-[10px] bg-red-500/10 text-red-500 border-0">{((d.achievedMonthly / d.targetMonthly) * 100).toFixed(0)}%</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
      </div>
    </AppLayout>
  );
}
