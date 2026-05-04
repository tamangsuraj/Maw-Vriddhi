import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { dealers } from "@/data/dealers";
import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { ArrowUpDown, ArrowUp, ArrowDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type SortKey = "name" | "totalEnquiries" | "bookings" | "retail" | "conversionRate" | "achievedMonthly";
type SortDir = "asc" | "desc";

const pct = (achieved: number, target: number) => ((achieved / target) * 100).toFixed(0);

export default function Dealers() {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("retail");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const filtered = useMemo(() => {
    let data = dealers.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.location.toLowerCase().includes(search.toLowerCase()));
    data = [...data].sort((a, b) => {
      const av = a[sortKey] as number | string;
      const bv = b[sortKey] as number | string;
      if (typeof av === "string") return sortDir === "asc" ? av.localeCompare(bv as string) : (bv as string).localeCompare(av);
      return sortDir === "asc" ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
    return data;
  }, [search, sortKey, sortDir]);

  const chartData = dealers.map(d => ({
    name: d.name.replace("MAW ", ""),
    Enquiries: d.totalEnquiries,
    Bookings: d.bookings,
    Retail: d.retail,
  }));

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="w-3 h-3 ml-1 opacity-40" />;
    return sortDir === "asc" ? <ArrowUp className="w-3 h-3 ml-1 text-primary" /> : <ArrowDown className="w-3 h-3 ml-1 text-primary" />;
  };

  return (
    <AppLayout title="Dealer Performance" subtitle="Compare and rank all dealerships">
      <Card className="border-card-border bg-card mb-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Dealer Comparison — Enquiries vs Bookings vs Retail</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barGap={2} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-25} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Enquiries" fill="#3b82f6" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Bookings" fill="#f59e0b" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Retail" fill="#10b981" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-card-border bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">All Dealers</CardTitle>
            <div className="relative w-52">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input
                placeholder="Search dealers..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-8 h-8 text-xs"
                data-testid="input-search-dealers"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-xs w-8">Rank</TableHead>
                  {([
                    ["name", "Dealer Name"],
                    ["totalEnquiries", "Enquiries"],
                    ["bookings", "Bookings"],
                    ["retail", "Retail"],
                    ["conversionRate", "Conv %"],
                    ["achievedMonthly", "Target Ach."],
                  ] as [SortKey, string][]).map(([key, label]) => (
                    <TableHead
                      key={key}
                      className="text-xs cursor-pointer select-none hover:text-foreground"
                      onClick={() => handleSort(key)}
                      data-testid={`sort-${key}`}
                    >
                      <div className="flex items-center">{label}<SortIcon col={key} /></div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((d, i) => {
                  const ach = parseInt(pct(d.achievedMonthly, d.targetMonthly));
                  const isGood = ach >= 90;
                  const isWarn = ach >= 70 && ach < 90;
                  return (
                    <TableRow key={d.id} className="border-border text-xs" data-testid={`row-dealer-${d.id}`}>
                      <TableCell>
                        <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-foreground">{d.name}</div>
                        <div className="text-muted-foreground text-[10px]">{d.location}</div>
                      </TableCell>
                      <TableCell className="font-medium">{d.totalEnquiries}</TableCell>
                      <TableCell>{d.bookings}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 border-0 text-[10px]">{d.retail}</Badge>
                      </TableCell>
                      <TableCell>{d.conversionRate.toFixed(1)}%</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-1.5 min-w-[50px]">
                            <div
                              className={cn("h-1.5 rounded-full", isGood ? "bg-emerald-500" : isWarn ? "bg-amber-500" : "bg-red-500")}
                              style={{ width: `${Math.min(ach, 100)}%` }}
                            />
                          </div>
                          <span className={cn("text-[10px] font-semibold w-8 text-right", isGood ? "text-emerald-500" : isWarn ? "text-amber-500" : "text-red-500")}>
                            {ach}%
                          </span>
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
