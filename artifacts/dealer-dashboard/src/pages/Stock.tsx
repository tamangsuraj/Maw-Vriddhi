import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { stock, stockByModel } from "@/data/stock";
import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Search, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Stock() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "fast" | "slow" | "normal">("all");

  const filtered = useMemo(() => {
    return stock.filter(s => {
      const matchSearch = s.model.toLowerCase().includes(search.toLowerCase()) ||
        s.variant.toLowerCase().includes(search.toLowerCase()) ||
        s.color.toLowerCase().includes(search.toLowerCase()) ||
        s.location.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === "all" || s.category === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  const lowStock = stock.filter(s => s.availableUnits <= 3).sort((a, b) => a.availableUnits - b.availableUnits);
  const fastMoving = stock.filter(s => s.category === "fast").sort((a, b) => b.soldLast30Days - a.soldLast30Days).slice(0, 5);
  const slowMoving = stock.filter(s => s.category === "slow").sort((a, b) => a.soldLast30Days - b.soldLast30Days).slice(0, 5);

  const modelData = stockByModel();
  const totalUnits = stock.reduce((s, i) => s + i.availableUnits, 0);

  return (
    <AppLayout title="Stock Management" subtitle="Inventory levels, movement and alerts">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Units</div>
          <div className="text-2xl font-bold text-foreground" data-testid="kpi-total-units">{totalUnits}</div>
          <div className="text-xs text-muted-foreground">In inventory</div>
        </Card>
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Low Stock Alerts</div>
          <div className="text-2xl font-bold text-red-500">{lowStock.length}</div>
          <div className="text-xs text-muted-foreground">Units &le; 3</div>
        </Card>
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Fast Moving</div>
          <div className="text-2xl font-bold text-emerald-500">{stock.filter(s => s.category === "fast").length}</div>
          <div className="text-xs text-muted-foreground">SKUs</div>
        </Card>
        <Card className="border-card-border bg-card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Slow Moving</div>
          <div className="text-2xl font-bold text-amber-500">{stock.filter(s => s.category === "slow").length}</div>
          <div className="text-xs text-muted-foreground">SKUs</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Stock vs Sales by Model (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={modelData} barGap={4} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="model" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="available" fill="#3b82f6" name="Available" radius={[3, 3, 0, 0]} />
                <Bar dataKey="sold" fill="#10b981" name="Sold (30d)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card className="border-card-border bg-card">
            <CardHeader className="pb-2 pt-3 px-4">
              <CardTitle className="text-xs font-semibold flex items-center gap-1.5 text-red-500">
                <AlertTriangle className="w-3.5 h-3.5" /> Low Stock Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-3">
              <div className="space-y-2">
                {lowStock.slice(0, 5).map(s => (
                  <div key={s.id} className="flex items-center justify-between" data-testid={`low-stock-${s.id}`}>
                    <div>
                      <div className="text-xs font-medium text-foreground">{s.model} {s.variant}</div>
                      <div className="text-[10px] text-muted-foreground">{s.color} · {s.location}</div>
                    </div>
                    <Badge variant="secondary" className="bg-red-500/10 text-red-500 border-0 text-[10px]">{s.availableUnits} left</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Card className="border-card-border bg-card">
              <CardHeader className="pb-1 pt-3 px-4">
                <CardTitle className="text-xs font-semibold flex items-center gap-1.5 text-emerald-500">
                  <TrendingUp className="w-3.5 h-3.5" /> Fast Moving
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-3">
                <div className="space-y-1.5">
                  {fastMoving.map(s => (
                    <div key={s.id} className="flex justify-between items-center">
                      <span className="text-xs text-foreground">{s.model} {s.variant.split(" ")[0]}</span>
                      <span className="text-[10px] text-emerald-500 font-semibold">{s.soldLast30Days}/mo</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-card-border bg-card">
              <CardHeader className="pb-1 pt-3 px-4">
                <CardTitle className="text-xs font-semibold flex items-center gap-1.5 text-amber-500">
                  <TrendingDown className="w-3.5 h-3.5" /> Slow Moving
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-3">
                <div className="space-y-1.5">
                  {slowMoving.map(s => (
                    <div key={s.id} className="flex justify-between items-center">
                      <span className="text-xs text-foreground">{s.model} {s.variant.split(" ")[0]}</span>
                      <span className="text-[10px] text-amber-500 font-semibold">{s.soldLast30Days}/mo</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <CardTitle className="text-sm font-semibold">Inventory ({filtered.length} SKUs)</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input placeholder="Search stock..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-8 text-xs w-44" data-testid="input-search-stock" />
              </div>
              {(["all", "fast", "slow", "normal"] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)} className={cn("text-[10px] px-2 py-1 rounded capitalize", filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground")}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-xs">Model</TableHead>
                  <TableHead className="text-xs">Variant</TableHead>
                  <TableHead className="text-xs">Color</TableHead>
                  <TableHead className="text-xs text-right">Units</TableHead>
                  <TableHead className="text-xs">Location</TableHead>
                  <TableHead className="text-xs text-right">Sold/30d</TableHead>
                  <TableHead className="text-xs">Category</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(s => (
                  <TableRow key={s.id} className="border-border text-xs" data-testid={`row-stock-${s.id}`}>
                    <TableCell className="font-semibold text-foreground">{s.model}</TableCell>
                    <TableCell>{s.variant}</TableCell>
                    <TableCell>{s.color}</TableCell>
                    <TableCell className="text-right">
                      <span className={cn("font-bold", s.availableUnits <= 3 ? "text-red-500" : s.availableUnits <= 6 ? "text-amber-500" : "text-foreground")}>
                        {s.availableUnits}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{s.location}</TableCell>
                    <TableCell className="text-right">{s.soldLast30Days}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={cn(
                        "text-[10px] border-0",
                        s.category === "fast" ? "bg-emerald-500/10 text-emerald-600" :
                        s.category === "slow" ? "bg-amber-500/10 text-amber-600" :
                        "bg-blue-500/10 text-blue-600"
                      )}>
                        {s.category}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
