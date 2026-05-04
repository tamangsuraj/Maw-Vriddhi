import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { agents } from "@/data/agents";
import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { Search, Trophy, UserCheck, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const COLORS = ["#f59e0b", "#94a3b8", "#b45309", "#10b981", "#3b82f6", "#8b5cf6"];

export default function Agents() {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<"retail" | "enquiries" | "revenue">("retail");

  const sorted = useMemo(() => {
    return [...agents]
      .filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.dealerName.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => b[sortKey] - a[sortKey]);
  }, [search, sortKey]);

  const top3 = [...agents].sort((a, b) => b.retail - a.retail).slice(0, 3);
  const totalEnq = agents.reduce((s, a) => s + a.enquiries, 0);
  const totalRetail = agents.reduce((s, a) => s + a.retail, 0);
  const avgConv = ((totalRetail / totalEnq) * 100).toFixed(1);

  const chartData = [...agents].sort((a, b) => b.retail - a.retail).slice(0, 10).map(a => ({
    name: a.name.split(" ")[0],
    Retail: a.retail,
    Bookings: a.bookings,
  }));

  return (
    <AppLayout title="Sales Agent Performance" subtitle="Leaderboard and individual KPIs">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <KpiCard label="Total Agents" value={agents.length} icon={<UserCheck className="w-4 h-4" />} />
        <KpiCard label="Total Enquiries" value={totalEnq.toLocaleString()} trend={6.2} trendLabel="vs last month" />
        <KpiCard label="Total Retail" value={totalRetail.toLocaleString()} variant="success" trend={4.1} trendLabel="vs last month" icon={<TrendingUp className="w-4 h-4" />} />
        <KpiCard label="Avg Conversion" value={`${avgConv}%`} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="space-y-3">
          <div className="text-sm font-semibold text-foreground flex items-center gap-2 mb-1">
            <Trophy className="w-4 h-4 text-amber-500" /> Top Performers
          </div>
          {top3.map((a, i) => (
            <Card key={a.id} className={cn("border-card-border", i === 0 && "border-amber-500/30 bg-amber-500/5")} data-testid={`top-agent-${a.id}`}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold",
                    i === 0 ? "bg-amber-500 text-white" : i === 1 ? "bg-slate-400 text-white" : "bg-orange-600 text-white"
                  )}>#{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-foreground">{a.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{a.dealerName.replace("MAW ", "")}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-emerald-500">{a.retail}</div>
                    <div className="text-[10px] text-muted-foreground">units</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border">
                  <div className="text-center">
                    <div className="text-sm font-semibold">{a.enquiries}</div>
                    <div className="text-[10px] text-muted-foreground">Enquiries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-semibold">{a.bookings}</div>
                    <div className="text-[10px] text-muted-foreground">Bookings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-semibold text-emerald-500">
                      {((a.retail / a.enquiries) * 100).toFixed(0)}%
                    </div>
                    <div className="text-[10px] text-muted-foreground">Conv.</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-2">
          <Card className="border-card-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Top 10 Agents — Retail vs Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData} barGap={2} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="Bookings" fill="#f59e0b" radius={[3, 3, 0, 0]}>
                    {chartData.map((_, i) => <Cell key={i} fill={i < 3 ? "#f59e0b" : "#f59e0b88"} />)}
                  </Bar>
                  <Bar dataKey="Retail" fill="#10b981" radius={[3, 3, 0, 0]}>
                    {chartData.map((_, i) => <Cell key={i} fill={i < 3 ? "#10b981" : "#10b98188"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <CardTitle className="text-sm font-semibold">All Agents</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-8 text-xs w-44" data-testid="input-search-agents" />
              </div>
              <div className="flex gap-1">
                {(["retail", "enquiries", "revenue"] as const).map(k => (
                  <button
                    key={k}
                    onClick={() => setSortKey(k)}
                    className={cn("text-[10px] px-2 py-1 rounded capitalize", sortKey === k ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground")}
                    data-testid={`sort-agents-${k}`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-xs w-8">Rank</TableHead>
                  <TableHead className="text-xs">Agent</TableHead>
                  <TableHead className="text-xs">Dealer</TableHead>
                  <TableHead className="text-xs text-right">Enq</TableHead>
                  <TableHead className="text-xs text-right">TD</TableHead>
                  <TableHead className="text-xs text-right">Book</TableHead>
                  <TableHead className="text-xs text-right">Retail</TableHead>
                  <TableHead className="text-xs text-right">Revenue</TableHead>
                  <TableHead className="text-xs">Target</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((a, i) => {
                  const ach = Math.round((a.achievedMonthly / a.targetMonthly) * 100);
                  return (
                    <TableRow key={a.id} className="border-border text-xs" data-testid={`row-agent-${a.id}`}>
                      <TableCell>
                        <span className={cn(
                          "w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center",
                          i === 0 ? "bg-amber-500 text-white" : i === 1 ? "bg-slate-400 text-white" : i === 2 ? "bg-orange-600 text-white" : "bg-muted text-muted-foreground"
                        )}>{i + 1}</span>
                      </TableCell>
                      <TableCell className="font-medium text-foreground">{a.name}</TableCell>
                      <TableCell className="text-muted-foreground">{a.dealerName.replace("MAW ", "")}</TableCell>
                      <TableCell className="text-right">{a.enquiries}</TableCell>
                      <TableCell className="text-right">{a.testDrives}</TableCell>
                      <TableCell className="text-right">{a.bookings}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 border-0 text-[10px]">{a.retail}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">{(a.revenue / 1000000).toFixed(1)}M</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <div className="flex-1 bg-muted rounded-full h-1.5 w-14">
                            <div className={cn("h-1.5 rounded-full", ach >= 90 ? "bg-emerald-500" : ach >= 70 ? "bg-amber-500" : "bg-red-500")} style={{ width: `${Math.min(ach, 100)}%` }} />
                          </div>
                          <span className={cn("text-[10px] w-7 text-right", ach >= 90 ? "text-emerald-500" : ach >= 70 ? "text-amber-500" : "text-red-500")}>{ach}%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
