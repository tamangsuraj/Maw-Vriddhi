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
  model: z.enum(["NAMMI Box", "NAMMI VIGO", "SERES"], { required_error: "Model is required" }),
  walkIn: z.coerce.number().min(0),
  digital: z.coerce.number().min(0),
  telephone: z.coerce.number().min(0),
  fieldActivity: z.coerce.number().min(0),
  testDrives: z.coerce.number().min(0),
  bookings: z.coerce.number().min(0),
  retail: z.coerce.number().min(0),
  revenue: z.coerce.number().min(0),
  remarks: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function DailyReport() {
  const [reports, setReports] = useState<DailyReportData[]>(initialReports.slice(0, 18));
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      dealerId: "",
      model: "NAMMI VIGO",
      walkIn: 0, digital: 0, telephone: 0, fieldActivity: 0,
      testDrives: 0, bookings: 0, retail: 0, revenue: 0,
      remarks: "",
    },
  });

  const watchWalkIn = form.watch("walkIn") || 0;
  const watchDigital = form.watch("digital") || 0;
  const watchTelephone = form.watch("telephone") || 0;
  const watchField = form.watch("fieldActivity") || 0;
  const totalEnquiry = watchWalkIn + watchDigital + watchTelephone + watchField;

  const onSubmit = (data: FormData) => {
    const dealer = dealers.find(d => d.id === data.dealerId);
    const total = data.walkIn + data.digital + data.telephone + data.fieldActivity;
    const newReport: DailyReportData = {
      id: `R${Date.now()}`,
      date: data.date,
      nepaliDate: "Baisakh 2083",
      dealerId: data.dealerId,
      dealerName: dealer?.name || "",
      model: data.model,
      walkIn: data.walkIn,
      digital: data.digital,
      telephone: data.telephone,
      fieldActivity: data.fieldActivity,
      totalEnquiry: total,
      testDrives: data.testDrives,
      bookings: data.bookings,
      retail: data.retail,
      revenue: data.revenue,
      remarks: data.remarks || "",
    };
    setReports(prev => [newReport, ...prev]);
    toast({ title: "Report submitted", description: "Daily report has been recorded successfully." });
    form.reset({
      date: new Date().toISOString().split("T")[0],
      dealerId: "", model: "NAMMI VIGO",
      walkIn: 0, digital: 0, telephone: 0, fieldActivity: 0,
      testDrives: 0, bookings: 0, retail: 0, revenue: 0, remarks: "",
    });
  };

  return (
    <AppLayout title="Daily Report" subtitle="Submit and review daily sales data — Baisakh 2083">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="border-card-border bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />
                New Daily Entry
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <FormField control={form.control} name="date" render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel className="text-xs">Date</FormLabel>
                        <FormControl><Input type="date" {...field} data-testid="input-date" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="dealerId" render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel className="text-xs">Dealer / Showroom</FormLabel>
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

                    <FormField control={form.control} name="model" render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel className="text-xs">Model</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select model" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="NAMMI Box">NAMMI Box</SelectItem>
                            <SelectItem value="NAMMI VIGO">NAMMI VIGO</SelectItem>
                            <SelectItem value="SERES">SERES</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <div className="rounded-lg bg-muted/40 p-3 space-y-2">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Enquiry Sources <span className="text-primary font-bold ml-2">Total: {totalEnquiry}</span>
                    </div>
                    {(["walkIn", "digital", "telephone", "fieldActivity"] as const).map(name => (
                      <FormField key={name} control={form.control} name={name} render={({ field }) => (
                        <FormItem>
                          <div className="flex items-center gap-3">
                            <FormLabel className="text-xs w-28 text-muted-foreground capitalize flex-shrink-0">
                              {name === "walkIn" ? "Walk-In" : name === "fieldActivity" ? "Field Activity" : name.charAt(0).toUpperCase() + name.slice(1)}
                            </FormLabel>
                            <FormControl><Input type="number" min={0} className="h-7 text-xs" {...field} /></FormControl>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )} />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {(["testDrives", "bookings", "retail"] as const).map(name => (
                      <FormField key={name} control={form.control} name={name} render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs capitalize">{name === "testDrives" ? "Test Drives" : name.charAt(0).toUpperCase() + name.slice(1)}</FormLabel>
                          <FormControl><Input type="number" min={0} {...field} data-testid={`input-${name}`} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    ))}

                    <FormField control={form.control} name="revenue" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs">Revenue (NPR)</FormLabel>
                        <FormControl><Input type="number" min={0} {...field} data-testid="input-revenue" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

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
              <CardTitle className="text-sm font-semibold">Baisakh Daily Reports ({reports.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-xs">Date</TableHead>
                      <TableHead className="text-xs">Dealer</TableHead>
                      <TableHead className="text-xs">Model</TableHead>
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
                        <TableCell>{r.nepaliDate || r.date}</TableCell>
                        <TableCell className="max-w-[110px] truncate">
                          {r.dealerName.replace(" (Naxal Showroom)", "").replace(" Brothers", "").replace(" Enterprise", "").replace(" Motors", "").replace(" Automobiles", "")}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={`border-0 text-[10px] ${r.model === "NAMMI VIGO" ? "bg-blue-500/10 text-blue-600" : r.model === "NAMMI Box" ? "bg-emerald-500/10 text-emerald-600" : "bg-violet-500/10 text-violet-600"}`}>
                            {r.model}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">{r.totalEnquiry}</TableCell>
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
