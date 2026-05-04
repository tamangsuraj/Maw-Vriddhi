import { AppLayout } from "@/components/layout/AppLayout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { dealers } from "@/data/dealers";
import { dailyReports as initialReports, type DailyReport as DailyReportData } from "@/data/dailyReports";
import { CheckCircle, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  date: z.string().min(1, "Date is required"),
  dealerId: z.string().min(1, "Dealer is required"),
  agentName: z.string().min(2, "Agent name must be at least 2 characters"),
  enquiries: z.coerce.number().min(0, "Must be 0 or more"),
  testDrives: z.coerce.number().min(0, "Must be 0 or more"),
  bookings: z.coerce.number().min(0, "Must be 0 or more"),
  retail: z.coerce.number().min(0, "Must be 0 or more"),
  revenue: z.coerce.number().min(0, "Must be 0 or more"),
  remarks: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function DailyReport() {
  const [reports, setReports] = useState<DailyReportData[]>(initialReports.slice(0, 15));
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      dealerId: "",
      agentName: "",
      enquiries: 0,
      testDrives: 0,
      bookings: 0,
      retail: 0,
      revenue: 0,
      remarks: "",
    },
  });

  const onSubmit = (data: FormData) => {
    const dealer = dealers.find(d => d.id === data.dealerId);
    const newReport: DailyReport = {
      id: `R${Date.now()}`,
      date: data.date,
      dealerId: data.dealerId,
      dealerName: dealer?.name || "",
      agentId: `A${Date.now()}`,
      agentName: data.agentName,
      enquiries: data.enquiries,
      testDrives: data.testDrives,
      bookings: data.bookings,
      retail: data.retail,
      revenue: data.revenue,
      remarks: data.remarks || "",
    };
    setReports(prev => [newReport, ...prev]);
    toast({ title: "Report submitted", description: "Daily report has been recorded successfully." });
    form.reset({ date: new Date().toISOString().split("T")[0], dealerId: "", agentName: "", enquiries: 0, testDrives: 0, bookings: 0, retail: 0, revenue: 0, remarks: "" });
  };

  return (
    <AppLayout title="Daily Report" subtitle="Submit and review daily sales data">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="border-card-border bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />
                New Entry
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField control={form.control} name="date" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Date</FormLabel>
                      <FormControl><Input type="date" {...field} data-testid="input-date" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="dealerId" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Dealer</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-dealer">
                            <SelectValue placeholder="Select dealer" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {dealers.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="agentName" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Sales Agent</FormLabel>
                      <FormControl><Input placeholder="Agent name" {...field} data-testid="input-agent-name" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <div className="grid grid-cols-2 gap-3">
                    {(["enquiries", "testDrives", "bookings", "retail"] as const).map(name => (
                      <FormField key={name} control={form.control} name={name} render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs capitalize">{name.replace(/([A-Z])/g, " $1")}</FormLabel>
                          <FormControl><Input type="number" min={0} {...field} data-testid={`input-${name}`} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    ))}
                  </div>

                  <FormField control={form.control} name="revenue" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Revenue (NPR)</FormLabel>
                      <FormControl><Input type="number" min={0} {...field} data-testid="input-revenue" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="remarks" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Remarks</FormLabel>
                      <FormControl><Textarea placeholder="Optional remarks..." className="resize-none" rows={2} {...field} data-testid="input-remarks" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <Button type="submit" className="w-full" data-testid="button-submit-report">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Submit Report
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="border-card-border bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Submitted Reports ({reports.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-xs">Date</TableHead>
                      <TableHead className="text-xs">Dealer</TableHead>
                      <TableHead className="text-xs">Agent</TableHead>
                      <TableHead className="text-xs text-right">Enq</TableHead>
                      <TableHead className="text-xs text-right">TD</TableHead>
                      <TableHead className="text-xs text-right">Book</TableHead>
                      <TableHead className="text-xs text-right">Retail</TableHead>
                      <TableHead className="text-xs text-right">Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map(r => (
                      <TableRow key={r.id} className="border-border text-xs" data-testid={`row-report-${r.id}`}>
                        <TableCell>{r.date}</TableCell>
                        <TableCell className="max-w-[120px] truncate">{r.dealerName.replace("MAW ", "")}</TableCell>
                        <TableCell>{r.agentName}</TableCell>
                        <TableCell className="text-right">{r.enquiries}</TableCell>
                        <TableCell className="text-right">{r.testDrives}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 border-0 text-[10px]">{r.bookings}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 border-0 text-[10px]">{r.retail}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">{r.revenue > 0 ? `${(r.revenue / 1000000).toFixed(1)}M` : "—"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
