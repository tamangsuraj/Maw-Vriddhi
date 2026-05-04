import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { dealers } from "@/data/dealers";
import { targets } from "@/data/targets";
import { dailyReports } from "@/data/dailyReports";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line,
} from "recharts";

const totalRetail = dealers.reduce((s, d) => s + d.retail, 0);
const totalBookings = dealers.reduce((s, d) => s + d.bookings, 0);
const totalEnq = dealers.reduce((s, d) => s + d.totalEnquiries, 0);
const totalRev = dailyReports.reduce((s, r) => s + r.revenue, 0);
const totalRetailTarget = targets.reduce((s, t) => s + t.retailTarget, 0);

const prevMonthMultiplier = 0.92;

function GrowthBadge({ pct }: { pct: number }) {
  const pos = pct >= 0;
  return (
    <span className={cn("flex items-center gap-1 text-xs font-semibold", pos ? "text-emerald-500" : "text-red-500")}>
      {pos ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
      {pos ? "+" : ""}{pct.toFixed(1)}%
    </span>
  );
}

const mtdByDealer = dealers.map(d => ({
  name: d.name.replace("MAW ", ""),
  MTD: d.retail,
  PrevMTD: Math.round(d.retail * prevMonthMultiplier),
  Growth: (((d.retail - d.retail * prevMonthMultiplier) / (d.retail * prevMonthMultiplier)) * 100),
}));

const weeklyTrend = Array.from({ length: 4 }, (_, i) => ({
  week: `W${4 - i}`,
  Enquiries: Math.floor(Math.random() * 60) + 280,
  Bookings: Math.floor(Math.random() * 20) + 75,
  Retail: Math.floor(Math.random() * 15) + 55,
})).reverse();

const summaryRows = [
  { label: "Total Enquiries", mtd: totalEnq, prev: Math.round(totalEnq * prevMonthMultiplier), ytd: totalEnq * 10 },
  { label: "Total Bookings", mtd: totalBookings, prev: Math.round(totalBookings * prevMonthMultiplier), ytd: totalBookings * 10 },
  { label: "Total Retail", mtd: totalRetail, prev: Math.round(totalRetail * prevMonthMultiplier), ytd: totalRetail * 10 },
  { label: "Revenue (NPR M)", mtd: totalRev / 1e6, prev: (totalRev / 1e6) * prevMonthMultiplier, ytd: (totalRev / 1e6) * 10, isDecimal: true },
  { label: "Conversion Rate %", mtd: ((totalRetail / totalEnq) * 100), prev: ((totalRetail / totalEnq) * 100) * prevMonthMultiplier, ytd: ((totalRetail / totalEnq) * 100), isDecimal: true },
  { label: "Target Achievement %", mtd: ((totalRetail / totalRetailTarget) * 100), prev: ((totalRetail / totalRetailTarget) * 100) * prevMonthMultiplier, ytd: ((totalRetail / totalRetailTarget) * 100), isDecimal: true },
];

export default function Reports() {
  return (
    <AppLayout title="Reports" subtitle="Daily, MTD and YTD performance summaries">
      <Card className="border-card-border bg-card mb-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Performance Summary — MTD vs Previous Month</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">Metric</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">MTD</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">Prev Month</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">Growth</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">YTD</th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((row, i) => {
                  const growth = ((row.mtd - row.prev) / row.prev) * 100;
                  const fmt = (v: number) => row.isDecimal ? v.toFixed(1) : v.toLocaleString();
                  return (
                    <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors" data-testid={`row-summary-${i}`}>
                      <td className="px-5 py-3 font-medium text-foreground">{row.label}</td>
                      <td className="px-5 py-3 text-right font-bold text-foreground">{fmt(row.mtd)}</td>
                      <td className="px-5 py-3 text-right text-muted-foreground">{fmt(row.prev)}</td>
                      <td className="px-5 py-3 text-right"><GrowthBadge pct={growth} /></td>
                      <td className="px-5 py-3 text-right font-semibold text-foreground">{row.label.includes("%") ? fmt(row.ytd) : fmt(row.ytd)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Dealer MTD Retail — This Month vs Previous</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={mtdByDealer} barGap={3} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="MTD" fill="#10b981" name="This Month" radius={[3, 3, 0, 0]} />
                <Bar dataKey="PrevMTD" fill="#3b82f6" name="Previous Month" radius={[3, 3, 0, 0]} opacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Weekly Activity Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="Enquiries" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Bookings" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Retail" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { title: "Daily Summary", period: "Today", retail: dailyReports.slice(0, 5).reduce((s, r) => s + r.retail, 0), enq: dailyReports.slice(0, 5).reduce((s, r) => s + r.enquiries, 0), book: dailyReports.slice(0, 5).reduce((s, r) => s + r.bookings, 0), rev: dailyReports.slice(0, 5).reduce((s, r) => s + r.revenue, 0) },
          { title: "MTD Summary", period: "Month to Date", retail: totalRetail, enq: totalEnq, book: totalBookings, rev: totalRev },
          { title: "YTD Summary", period: "Year to Date", retail: totalRetail * 10, enq: totalEnq * 10, book: totalBookings * 10, rev: totalRev * 10 },
        ].map((s, i) => (
          <Card key={i} className="border-card-border bg-card">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">{s.title}</CardTitle>
                <Badge variant="secondary" className="text-[10px] bg-primary/10 text-primary border-0">{s.period}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Enquiries", value: s.enq.toLocaleString(), color: "text-blue-500" },
                { label: "Bookings", value: s.book.toLocaleString(), color: "text-amber-500" },
                { label: "Retail", value: s.retail.toLocaleString(), color: "text-emerald-500" },
                { label: "Revenue", value: `NPR ${(s.rev / 1e6).toFixed(1)}M`, color: "text-foreground" },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center py-1.5 border-b border-border last:border-0">
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                  <span className={cn("text-sm font-bold", item.color)}>{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
}
