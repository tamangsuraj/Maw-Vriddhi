export interface DailyReport {
  id: string;
  date: string;
  nepaliDate: string;
  dealerId: string;
  dealerName: string;
  model: "NAMMI Box" | "NAMMI VIGO" | "SERES";
  walkIn: number;
  digital: number;
  telephone: number;
  fieldActivity: number;
  totalEnquiry: number;
  testDrives: number;
  bookings: number;
  retail: number;
  revenue: number;
  remarks: string;
}

const d = (offset: number) => {
  const dt = new Date("2026-05-04");
  dt.setDate(dt.getDate() - offset);
  return dt.toISOString().split("T")[0];
};

export const dailyReports: DailyReport[] = [
  { id: "R001", date: d(0),  nepaliDate: "Baisakh 21", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 5,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 8,  testDrives: 7,  bookings: 0, retail: 1, revenue: 3400000, remarks: "Good walk-in day" },
  { id: "R002", date: d(0),  nepaliDate: "Baisakh 21", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 1,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 4,  bookings: 1, retail: 0, revenue: 0,       remarks: "" },
  { id: "R003", date: d(0),  nepaliDate: "Baisakh 21", dealerId: "D009", dealerName: "Euro Automobiles",        model: "NAMMI VIGO", walkIn: 0,  digital: 0, telephone: 0, fieldActivity: 16, totalEnquiry: 16, testDrives: 0,  bookings: 3, retail: 0, revenue: 0,       remarks: "Field activity - Chitwan" },
  { id: "R004", date: d(1),  nepaliDate: "Baisakh 20", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 0,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 2,  testDrives: 0,  bookings: 0, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R005", date: d(1),  nepaliDate: "Baisakh 20", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 1,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 2,  testDrives: 0,  bookings: 1, retail: 1, revenue: 3279000, remarks: "" },
  { id: "R006", date: d(1),  nepaliDate: "Baisakh 20", dealerId: "D003", dealerName: "Silver Moon",             model: "NAMMI VIGO", walkIn: 0,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 0,  testDrives: 0,  bookings: 1, retail: 1, revenue: 3400000, remarks: "Follow-up converted" },
  { id: "R007", date: d(2),  nepaliDate: "Baisakh 19", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 1,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 4,  bookings: 3, retail: 2, revenue: 6800000, remarks: "" },
  { id: "R008", date: d(2),  nepaliDate: "Baisakh 19", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 0,  digital: 0, telephone: 0, fieldActivity: 5,  totalEnquiry: 5,  testDrives: 3,  bookings: 3, retail: 2, revenue: 6558000, remarks: "Field activity generated leads" },
  { id: "R009", date: d(2),  nepaliDate: "Baisakh 19", dealerId: "D005", dealerName: "Brisha Enterprise",       model: "NAMMI VIGO", walkIn: 0,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 0,  testDrives: 1,  bookings: 0, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R010", date: d(3),  nepaliDate: "Baisakh 17", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 3,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 8,  testDrives: 5,  bookings: 5, retail: 2, revenue: 6800000, remarks: "Strong day" },
  { id: "R011", date: d(3),  nepaliDate: "Baisakh 17", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 5,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 5,  testDrives: 5,  bookings: 5, retail: 3, revenue: 9837000, remarks: "" },
  { id: "R012", date: d(3),  nepaliDate: "Baisakh 17", dealerId: "D006", dealerName: "Emrald Motors",           model: "NAMMI VIGO", walkIn: 2,  digital: 0, telephone: 1, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 2,  bookings: 1, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R013", date: d(4),  nepaliDate: "Baisakh 16", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 4,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 6,  testDrives: 3,  bookings: 3, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R014", date: d(4),  nepaliDate: "Baisakh 16", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 1,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 2,  testDrives: 2,  bookings: 3, retail: 1, revenue: 3279000, remarks: "" },
  { id: "R015", date: d(4),  nepaliDate: "Baisakh 16", dealerId: "D003", dealerName: "Silver Moon",             model: "NAMMI VIGO", walkIn: 1,  digital: 3, telephone: 0, fieldActivity: 0,  totalEnquiry: 5,  testDrives: 0,  bookings: 1, retail: 2, revenue: 6800000, remarks: "" },
  { id: "R016", date: d(5),  nepaliDate: "Baisakh 15", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 3,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 6,  testDrives: 4,  bookings: 2, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R017", date: d(5),  nepaliDate: "Baisakh 15", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 3,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 3,  bookings: 2, retail: 1, revenue: 3279000, remarks: "" },
  { id: "R018", date: d(5),  nepaliDate: "Baisakh 15", dealerId: "D009", dealerName: "Euro Automobiles",        model: "NAMMI VIGO", walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 3,  totalEnquiry: 5,  testDrives: 2,  bookings: 1, retail: 0, revenue: 0,       remarks: "" },
  { id: "R019", date: d(6),  nepaliDate: "Baisakh 14", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 4,  testDrives: 2,  bookings: 0, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R020", date: d(6),  nepaliDate: "Baisakh 14", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 2,  testDrives: 2,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R021", date: d(6),  nepaliDate: "Baisakh 14", dealerId: "D004", dealerName: "Bhattarai Brothers",      model: "NAMMI VIGO", walkIn: 1,  digital: 0, telephone: 0, fieldActivity: 2,  totalEnquiry: 3,  testDrives: 1,  bookings: 1, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R022", date: d(7),  nepaliDate: "Baisakh 13", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 3,  bookings: 0, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R023", date: d(7),  nepaliDate: "Baisakh 13", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 1,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 1,  testDrives: 1,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R024", date: d(7),  nepaliDate: "Baisakh 13", dealerId: "D006", dealerName: "Emrald Motors",           model: "NAMMI Box",  walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 2,  testDrives: 1,  bookings: 1, retail: 1, revenue: 3279000, remarks: "" },
  { id: "R025", date: d(9),  nepaliDate: "Baisakh 11", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 5,  testDrives: 3,  bookings: 2, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R026", date: d(9),  nepaliDate: "Baisakh 11", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 4,  digital: 0, telephone: 1, fieldActivity: 0,  totalEnquiry: 5,  testDrives: 3,  bookings: 1, retail: 0, revenue: 0,       remarks: "" },
  { id: "R027", date: d(9),  nepaliDate: "Baisakh 11", dealerId: "D009", dealerName: "Euro Automobiles",        model: "NAMMI Box",  walkIn: 4,  digital: 0, telephone: 0, fieldActivity: 12, totalEnquiry: 16, testDrives: 2,  bookings: 2, retail: 0, revenue: 0,       remarks: "Field activity in Chitwan" },
  { id: "R028", date: d(10), nepaliDate: "Baisakh 10", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 7,  testDrives: 4,  bookings: 2, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R029", date: d(10), nepaliDate: "Baisakh 10", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 4,  digital: 0, telephone: 1, fieldActivity: 0,  totalEnquiry: 5,  testDrives: 3,  bookings: 2, retail: 1, revenue: 3279000, remarks: "" },
  { id: "R030", date: d(10), nepaliDate: "Baisakh 10", dealerId: "D003", dealerName: "Silver Moon",             model: "NAMMI VIGO", walkIn: 1,  digital: 2, telephone: 0, fieldActivity: 0,  totalEnquiry: 4,  testDrives: 0,  bookings: 0, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R031", date: d(11), nepaliDate: "Baisakh 9",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 3,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 5,  testDrives: 3,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R032", date: d(11), nepaliDate: "Baisakh 9",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 2,  testDrives: 1,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R033", date: d(11), nepaliDate: "Baisakh 9",  dealerId: "D004", dealerName: "Bhattarai Brothers",      model: "NAMMI Box",  walkIn: 1,  digital: 0, telephone: 1, fieldActivity: 2,  totalEnquiry: 4,  testDrives: 2,  bookings: 1, retail: 1, revenue: 3279000, remarks: "" },
  { id: "R034", date: d(12), nepaliDate: "Baisakh 8",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 2,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 2,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R035", date: d(12), nepaliDate: "Baisakh 8",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 1,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 1,  testDrives: 1,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R036", date: d(12), nepaliDate: "Baisakh 8",  dealerId: "D005", dealerName: "Brisha Enterprise",       model: "NAMMI VIGO", walkIn: 2,  digital: 2, telephone: 1, fieldActivity: 0,  totalEnquiry: 5,  testDrives: 2,  bookings: 2, retail: 0, revenue: 0,       remarks: "" },
  { id: "R037", date: d(13), nepaliDate: "Baisakh 7",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 3,  digital: 1, telephone: 1, fieldActivity: 0,  totalEnquiry: 6,  testDrives: 4,  bookings: 2, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R038", date: d(13), nepaliDate: "Baisakh 7",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 2,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 2,  bookings: 1, retail: 0, revenue: 0,       remarks: "" },
  { id: "R039", date: d(13), nepaliDate: "Baisakh 7",  dealerId: "D009", dealerName: "Euro Automobiles",        model: "NAMMI VIGO", walkIn: 3,  digital: 0, telephone: 0, fieldActivity: 8,  totalEnquiry: 11, testDrives: 2,  bookings: 0, retail: 0, revenue: 0,       remarks: "Field campaign" },
  { id: "R040", date: d(14), nepaliDate: "Baisakh 6",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 3,  digital: 1, telephone: 1, fieldActivity: 0,  totalEnquiry: 9,  testDrives: 5,  bookings: 3, retail: 2, revenue: 6800000, remarks: "Good conversion day" },
  { id: "R041", date: d(14), nepaliDate: "Baisakh 6",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 4,  digital: 2, telephone: 1, fieldActivity: 2,  totalEnquiry: 9,  testDrives: 4,  bookings: 3, retail: 1, revenue: 3279000, remarks: "" },
  { id: "R042", date: d(14), nepaliDate: "Baisakh 6",  dealerId: "D006", dealerName: "Emrald Motors",           model: "NAMMI VIGO", walkIn: 4,  digital: 1, telephone: 1, fieldActivity: 0,  totalEnquiry: 6,  testDrives: 3,  bookings: 2, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R043", date: d(16), nepaliDate: "Baisakh 4",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 2,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 7,  testDrives: 4,  bookings: 0, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R044", date: d(16), nepaliDate: "Baisakh 4",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 5,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 6,  testDrives: 4,  bookings: 1, retail: 0, revenue: 0,       remarks: "" },
  { id: "R045", date: d(16), nepaliDate: "Baisakh 4",  dealerId: "D003", dealerName: "Silver Moon",             model: "NAMMI VIGO", walkIn: 1,  digital: 4, telephone: 0, fieldActivity: 0,  totalEnquiry: 6,  testDrives: 0,  bookings: 1, retail: 2, revenue: 6800000, remarks: "Digital leads converting well" },
  { id: "R046", date: d(17), nepaliDate: "Baisakh 3",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 3,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 6,  testDrives: 4,  bookings: 1, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R047", date: d(17), nepaliDate: "Baisakh 3",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 3,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 3,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R048", date: d(17), nepaliDate: "Baisakh 3",  dealerId: "D004", dealerName: "Bhattarai Brothers",      model: "NAMMI VIGO", walkIn: 2,  digital: 1, telephone: 0, fieldActivity: 0,  totalEnquiry: 3,  testDrives: 2,  bookings: 1, retail: 1, revenue: 3400000, remarks: "" },
  { id: "R049", date: d(18), nepaliDate: "Baisakh 2",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI VIGO", walkIn: 5,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 8,  testDrives: 5,  bookings: 2, retail: 1, revenue: 3400000, remarks: "Good opening day" },
  { id: "R050", date: d(18), nepaliDate: "Baisakh 2",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "NAMMI Box",  walkIn: 1,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 1,  testDrives: 1,  bookings: 0, retail: 0, revenue: 0,       remarks: "" },
  { id: "R051", date: d(18), nepaliDate: "Baisakh 2",  dealerId: "D001", dealerName: "MAW (Naxal Showroom)",    model: "SERES",      walkIn: 1,  digital: 0, telephone: 0, fieldActivity: 0,  totalEnquiry: 2,  testDrives: 0,  bookings: 0, retail: 1, revenue: 4800000, remarks: "SERES Premium delivery" },
];

export const getDailyTrend = () => {
  const days: { date: string; enquiries: number; bookings: number; retail: number }[] = [];
  for (let i = 20; i >= 1; i--) {
    const dt = new Date("2026-05-04");
    dt.setDate(dt.getDate() - i);
    const dateStr = dt.toISOString().split("T")[0];
    const dayReports = dailyReports.filter(r => r.date === dateStr);
    const enq = dayReports.reduce((s, r) => s + r.totalEnquiry, 0);
    const bk  = dayReports.reduce((s, r) => s + r.bookings, 0);
    const ret = dayReports.reduce((s, r) => s + r.retail, 0);
    days.push({ date: dt.toLocaleDateString("en", { month: "short", day: "numeric" }), enquiries: enq || 0, bookings: bk || 0, retail: ret || 0 });
  }
  return days;
};
