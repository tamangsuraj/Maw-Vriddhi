import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dealers } from "@/data/dealers";
import { TrendingUp, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

const stages = [
  { key: "enquiries", label: "Enquiry", color: "#3b82f6", bg: "bg-blue-500/10", text: "text-blue-500" },
  { key: "testDrives", label: "Test Drive", color: "#8b5cf6", bg: "bg-violet-500/10", text: "text-violet-500" },
  { key: "bookings", label: "Booking", color: "#f59e0b", bg: "bg-amber-500/10", text: "text-amber-500" },
  { key: "retail", label: "Retail", color: "#10b981", bg: "bg-emerald-500/10", text: "text-emerald-500" },
];

const pipelineTotals = {
  enquiries: dealers.reduce((s, d) => s + d.totalEnquiries, 0),
  testDrives: Math.round(dealers.reduce((s, d) => s + d.totalEnquiries, 0) * 0.402),
  bookings: dealers.reduce((s, d) => s + d.bookings, 0),
  retail: dealers.reduce((s, d) => s + d.retail, 0),
};

const dealerPipelineData = dealers.map(d => ({
  name: d.name.replace("MAW ", ""),
  Enquiries: d.totalEnquiries,
  Bookings: d.bookings,
  Retail: d.retail,
}));

export default function Pipeline() {
  const vals = [pipelineTotals.enquiries, pipelineTotals.testDrives, pipelineTotals.bookings, pipelineTotals.retail];

  return (
    <AppLayout title="Pipeline Management" subtitle="Track enquiry to retail conversion stages">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stages.map((stage, i) => {
          const val = vals[i];
          const prev = i > 0 ? vals[i - 1] : null;
          const convRate = prev ? ((val / prev) * 100).toFixed(1) : null;
          const width = (val / vals[0]) * 100;
          return (
            <Card key={stage.key} className="border-card-border bg-card" data-testid={`pipeline-stage-${stage.key}`}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className={cn("text-xs font-semibold uppercase tracking-wider", stage.text)}>{stage.label}</span>
                  {convRate && (
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />
                      {convRate}% from prev
                    </span>
                  )}
                </div>
                <div className="text-3xl font-bold text-foreground mb-3">{val.toLocaleString()}</div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-700"
                    style={{ width: `${width}%`, background: stage.color }}
                  />
                </div>
                <div className="text-xs text-muted-foreground mt-1">{width.toFixed(0)}% of enquiries</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Overall Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 pt-2">
              {stages.map((stage, i) => {
                const val = vals[i];
                const width = (val / vals[0]) * 100;
                return (
                  <div key={stage.key} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className={cn("font-semibold", stage.text)}>{stage.label}</span>
                      <span className="text-foreground font-bold">{val.toLocaleString()} units</span>
                    </div>
                    <div className="w-full bg-muted rounded-sm h-7 overflow-hidden">
                      <div
                        className="h-7 rounded-sm flex items-center px-3"
                        style={{ width: `${width}%`, background: stage.color }}
                      >
                        <span className="text-white text-xs font-bold">{width.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="pt-2 grid grid-cols-3 gap-2">
                <div className="text-center p-2 rounded bg-muted">
                  <div className="text-xs text-muted-foreground">Enq → TD</div>
                  <div className="font-bold text-violet-500">{((pipelineTotals.testDrives / pipelineTotals.enquiries) * 100).toFixed(1)}%</div>
                </div>
                <div className="text-center p-2 rounded bg-muted">
                  <div className="text-xs text-muted-foreground">TD → Book</div>
                  <div className="font-bold text-amber-500">{((pipelineTotals.bookings / pipelineTotals.testDrives) * 100).toFixed(1)}%</div>
                </div>
                <div className="text-center p-2 rounded bg-muted">
                  <div className="text-xs text-muted-foreground">Book → Retail</div>
                  <div className="font-bold text-emerald-500">{((pipelineTotals.retail / pipelineTotals.bookings) * 100).toFixed(1)}%</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-card-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Dealer Pipeline Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dealerPipelineData} barGap={2} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" angle={-30} textAnchor="end" height={45} />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Bar dataKey="Enquiries" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Bookings" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Retail" fill="#10b981" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
