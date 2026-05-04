import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { dealers } from "@/data/dealers";
import { targets } from "@/data/targets";
import { dailyReports } from "@/data/dailyReports";
import { monthlyPerformance } from "@/data/monthlyData";
import { TrendingUp, TrendingDown, Download, FileText, FileDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import { exportElementAsPDF } from "@/lib/exportPDF";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart, Line, ReferenceLine,
} from "recharts";

const totalRetailMTD = dealers.reduce((s, d) => s + d.retail, 0);
const totalBookingsMTD = dealers.reduce((s, d) => s + d.bookings, 0);
const totalEnqMTD = dealers.reduce((s, d) => s + d.totalEnquiries, 0);
const totalRevMTD = dailyReports.reduce((s, r) => s + r.revenue, 0);
const totalRetailTarget = targets.reduce((s, t) => s + t.retailTarget, 0);
const totalRetailYTD = dealers.reduce((s, d) => s + d.retailYTD, 0);
const totalEnqYTD = targets.reduce((s, t) => s + t.enquiryYTD, 0);
const totalBookingsYTD = targets.reduce((s, t) => s + t.bookingYTD, 0);
const totalRevYTD = targets.reduce((s, t) => s + t.revenueYTD, 0);

const chaitraPerf = monthlyPerformance.find(m => m.month === "Cha")!;

function GrowthBadge({ pct }: { pct: number }) {
  const pos = pct >= 0;
  return (
    <span className={cn("flex items-center gap-1 text-xs font-semibold", pos ? "text-emerald-500" : "text-red-500")}>
      {pos ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
      {pos ? "+" : ""}{pct.toFixed(1)}%
    </span>
  );
}

const summaryRows = [
  { label: "Total Enquiries",       mtd: totalEnqMTD,      prev: 570,                    ytd: totalEnqYTD },
  { label: "Total Bookings",        mtd: totalBookingsMTD, prev: 142,                    ytd: totalBookingsYTD },
  { label: "Total Retail",          mtd: totalRetailMTD,   prev: chaitraPerf.achieved,   ytd: totalRetailYTD },
  { label: "Revenue (NPR M)",       mtd: totalRevMTD/1e6,  prev: 354,                    ytd: totalRevYTD/1e6, isDecimal: true },
  { label: "Conversion Rate %",     mtd: totalEnqMTD > 0 ? (totalRetailMTD/totalEnqMTD)*100 : 0, prev: (107/570)*100, ytd: (totalRetailYTD/totalEnqYTD)*100, isDecimal: true },
  { label: "Target Achievement %",  mtd: totalRetailTarget > 0 ? (totalRetailMTD/totalRetailTarget)*100 : 0, prev: (107/76)*100, ytd: (totalRetailYTD/monthlyPerformance.reduce((s,m)=>s+m.target,0))*100, isDecimal: true },
];

const mtdByDealer = dealers.map(d => ({
  name: d.name.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "").replace(" Motors", "").replace(" Automobiles", "").replace(" Auto Mart", "").replace(" Automotives", "").replace(" (COCO)", ""),
  "Baisakh MTD": d.retail,
  "Target": d.targetMonthly,
  "YTD": d.retailYTD,
}));

const monthlyTrend = monthlyPerformance.map(m => ({
  month: m.month,
  Target: m.target,
  Achieved: m.achieved,
  "Ach %": Math.round(m.achievementPct),
}));

function exportCSV() {
  const headers = ["Dealer", "Location", "Type", "Baisakh Enquiries", "Baisakh Bookings", "Baisakh Retail", "Baisakh Target", "YTD Retail", "YTD Target"];
  const rows = dealers.map(d => [
    d.name, d.location, d.type, d.totalEnquiries, d.bookings, d.retail, d.targetMonthly, d.retailYTD, d.targetYTD
  ]);
  const csv = [headers, ...rows].map(r => r.map(String).map(v => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `MAW_Nepal_Dealer_Report_Baisakh_2083.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function exportMonthlyCSV() {
  const headers = ["Month", "Nepali Month", "Target (Units)", "Achieved (Units)", "Achievement %", "Revenue Collected (NPR M)", "Revenue Target (NPR M)"];
  const rows = monthlyPerformance.map(m => [m.month, m.nepaliMonth, m.target, m.achieved, m.achievementPct.toFixed(1), m.revenueCollected, m.revenueTarget]);
  const csv = [headers, ...rows].map(r => r.map(String).map(v => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `MAW_Nepal_Monthly_Performance_FY2082-83.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function exportPDF() {
  const styles = `
    body { font-family: Arial, sans-serif; font-size: 11px; color: #111; padding: 20px; }
    h1 { font-size: 16px; color: #047857; margin-bottom: 4px; }
    h2 { font-size: 13px; color: #334155; margin: 18px 0 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    p { color: #64748b; font-size: 10px; margin: 0 0 14px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    th { background: #f1f5f9; padding: 6px 10px; text-align: left; font-size: 10px; font-weight: 600; color: #475569; text-transform: uppercase; }
    td { padding: 6px 10px; border-bottom: 1px solid #f1f5f9; font-size: 10px; }
    tr:nth-child(even) td { background: #fafafa; }
    .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 16px; }
    .kpi { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; }
    .kpi-label { color: #64748b; font-size: 9px; text-transform: uppercase; font-weight: 600; }
    .kpi-value { font-size: 18px; font-weight: 700; color: #047857; margin: 4px 0; }
    .kpi-sub { color: #94a3b8; font-size: 9px; }
  `;
  const html = `<!DOCTYPE html><html><head><title>MAW Nepal — Report Baisakh 2083</title><style>${styles}</style></head><body>
    <h1>MAW Nepal — Sales & Marketing Report</h1>
    <p>Period: Baisakh 2083 (Month to Date)  |  Generated: ${new Date().toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" })}</p>
    <div class="kpi-grid">
      <div class="kpi"><div class="kpi-label">Total Enquiries</div><div class="kpi-value">${totalEnqMTD}</div><div class="kpi-sub">Baisakh MTD</div></div>
      <div class="kpi"><div class="kpi-label">Total Retail</div><div class="kpi-value">${totalRetailMTD}</div><div class="kpi-sub">vs target ${totalRetailTarget}</div></div>
      <div class="kpi"><div class="kpi-label">YTD Retail</div><div class="kpi-value">${totalRetailYTD}</div><div class="kpi-sub">FY 2082-83</div></div>
      <div class="kpi"><div class="kpi-label">MTD Revenue</div><div class="kpi-value">NPR ${(totalRevMTD/1e6).toFixed(1)}M</div><div class="kpi-sub">Collected MTD</div></div>
      <div class="kpi"><div class="kpi-label">YTD Revenue</div><div class="kpi-value">NPR ${(totalRevYTD/1e6).toFixed(0)}M</div><div class="kpi-sub">FY 2082-83</div></div>
      <div class="kpi"><div class="kpi-label">Conversion Rate</div><div class="kpi-value">${totalEnqMTD > 0 ? ((totalRetailMTD/totalEnqMTD)*100).toFixed(1) : "0.0"}%</div><div class="kpi-sub">Enquiry → Retail</div></div>
    </div>
    <h2>Dealer-wise Performance — Baisakh 2083 MTD</h2>
    <table><thead><tr><th>Dealer</th><th>Location</th><th>Enquiries</th><th>Bookings</th><th>Retail</th><th>Target</th><th>Ach %</th><th>YTD Retail</th></tr></thead><tbody>
      ${dealers.map(d => `<tr><td>${d.name}</td><td>${d.location}</td><td>${d.totalEnquiries}</td><td>${d.bookings}</td><td><b>${d.retail}</b></td><td>${d.targetMonthly}</td><td>${d.targetMonthly>0?((d.retail/d.targetMonthly)*100).toFixed(0):0}%</td><td>${d.retailYTD}</td></tr>`).join("")}
    </tbody></table>
    <h2>Monthly Performance — FY 2082-83 (Units)</h2>
    <table><thead><tr><th>Month</th><th>Target</th><th>Achieved</th><th>Ach %</th><th>Revenue Collected (NPR M)</th><th>Revenue Target (NPR M)</th></tr></thead><tbody>
      ${monthlyPerformance.map(m => `<tr><td>${m.nepaliMonth}</td><td>${m.target}</td><td>${m.achieved}</td><td>${m.achievementPct.toFixed(1)}%</td><td>${m.revenueCollected}</td><td>${m.revenueTarget}</td></tr>`).join("")}
    </tbody></table>
    <h2>Agent Performance Summary</h2>
    <table><thead><tr><th>Agent</th><th>Total Delivered (YTD)</th><th>Pipeline Count</th><th>Revenue (NPR M)</th></tr></thead><tbody>
      <tr><td>Sujita Phuyal</td><td>124</td><td>53</td><td>407.2</td></tr>
      <tr><td>Priya Khadka</td><td>115</td><td>42</td><td>378.1</td></tr>
      <tr><td>Bimal Dahal</td><td>110</td><td>33</td><td>361.1</td></tr>
      <tr><td>Arjun Dhungana</td><td>72</td><td>32</td><td>236.5</td></tr>
      <tr><td>Sushil Khadka</td><td>31</td><td>48</td><td>101.8</td></tr>
      <tr><td>Sushila Pandey</td><td>17</td><td>8</td><td>55.8</td></tr>
      <tr><td>Sahil Shrestha</td><td>12</td><td>35</td><td>39.4</td></tr>
    </tbody></table>
  </body></html>`;
  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 400);
}

export default function Reports() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const handleExportPagePDF = async () => {
    if (!contentRef.current) return;
    setExporting(true);
    try {
      await exportElementAsPDF(
        contentRef.current,
        "MAW_Nepal_Reports_Baisakh2083.pdf",
        "MAW Nepal — Reports · Baisakh 2083 MTD"
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <AppLayout title="Reports" subtitle="Daily, MTD and YTD performance summaries — FY 2082-83">
      <div className="flex items-center justify-end gap-2 mb-4">
        <Button variant="outline" size="sm" className="gap-2 text-xs" onClick={exportCSV}>
          <Download className="w-3.5 h-3.5" /> Dealer CSV
        </Button>
        <Button variant="outline" size="sm" className="gap-2 text-xs" onClick={exportMonthlyCSV}>
          <Download className="w-3.5 h-3.5" /> Monthly CSV
        </Button>
        <Button variant="outline" size="sm" className="gap-2 text-xs" onClick={exportPDF}>
          <FileText className="w-3.5 h-3.5" /> Print Report
        </Button>
        <Button
          size="sm"
          className="gap-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
          onClick={handleExportPagePDF}
          disabled={exporting}
        >
          {exporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileDown className="w-3.5 h-3.5" />}
          {exporting ? "Exporting…" : "Export PDF (with charts)"}
        </Button>
      </div>

      <div ref={contentRef}>
      <Card className="border-card-border bg-card mb-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Performance Summary — Baisakh 2083 MTD vs Chaitra</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">Metric</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">Baisakh MTD</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">Chaitra</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">MoM Growth</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground uppercase tracking-wider">YTD (FY 82-83)</th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((row, i) => {
                  const growth = row.prev > 0 ? ((row.mtd - row.prev) / row.prev) * 100 : 0;
                  const fmt = (v: number) => row.isDecimal ? v.toFixed(1) : Math.round(v).toLocaleString();
                  return (
                    <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-5 py-3 font-medium text-foreground">{row.label}</td>
                      <td className="px-5 py-3 text-right font-bold text-foreground">{fmt(row.mtd)}</td>
                      <td className="px-5 py-3 text-right text-muted-foreground">{fmt(row.prev)}</td>
                      <td className="px-5 py-3 text-right"><GrowthBadge pct={growth} /></td>
                      <td className="px-5 py-3 text-right font-semibold text-foreground">{fmt(row.ytd)}</td>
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
            <CardTitle className="text-sm font-semibold">Dealer Retail — Baisakh MTD vs YTD Target</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={mtdByDealer} barGap={2} barCategoryGap="25%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 8 }} stroke="hsl(var(--muted-foreground))" angle={-30} textAnchor="end" height={55} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Baisakh MTD" fill="#10b981" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Target" fill="#3b82f6" radius={[3, 3, 0, 0]} opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Monthly Target vs Achievement — FY 2082-83</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" unit="%" domain={[0, 160]} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="left" dataKey="Target" fill="#3b82f6" opacity={0.5} radius={[2, 2, 0, 0]} />
                <Bar yAxisId="left" dataKey="Achieved" fill="#10b981" radius={[2, 2, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="Ach %" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 3 }} />
                <ReferenceLine yAxisId="right" y={100} stroke="#10b981" strokeDasharray="4 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          {
            title: "Daily Summary",
            period: "Today (Baisakh 21)",
            retail: dailyReports.filter(r => r.date === "2026-05-04").reduce((s, r) => s + r.retail, 0),
            enq: dailyReports.filter(r => r.date === "2026-05-04").reduce((s, r) => s + r.totalEnquiry, 0),
            book: dailyReports.filter(r => r.date === "2026-05-04").reduce((s, r) => s + r.bookings, 0),
            rev: dailyReports.filter(r => r.date === "2026-05-04").reduce((s, r) => s + r.revenue, 0),
          },
          {
            title: "MTD Summary",
            period: "Baisakh 2083",
            retail: totalRetailMTD,
            enq: totalEnqMTD,
            book: totalBookingsMTD,
            rev: totalRevMTD,
          },
          {
            title: "YTD Summary",
            period: "FY 2082-83",
            retail: totalRetailYTD,
            enq: totalEnqYTD,
            book: totalBookingsYTD,
            rev: totalRevYTD,
          },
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
                { label: "Enquiries",  value: s.enq.toLocaleString(),              color: "text-blue-500" },
                { label: "Bookings",   value: s.book.toLocaleString(),             color: "text-amber-500" },
                { label: "Retail",     value: s.retail.toLocaleString(),           color: "text-emerald-500" },
                { label: "Revenue",    value: `NPR ${(s.rev / 1e6).toFixed(1)}M`,  color: "text-foreground" },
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
      </div>
    </AppLayout>
  );
}
