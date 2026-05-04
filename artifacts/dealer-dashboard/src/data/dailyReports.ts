export interface DailyReport {
  id: string;
  date: string;
  dealerId: string;
  dealerName: string;
  agentId: string;
  agentName: string;
  enquiries: number;
  testDrives: number;
  bookings: number;
  retail: number;
  revenue: number;
  remarks: string;
}

const generateDate = (daysAgo: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split("T")[0];
};

export const dailyReports: DailyReport[] = [
  { id: "R001", date: generateDate(0), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A001", agentName: "Anil Sharma", enquiries: 12, testDrives: 5, bookings: 3, retail: 2, revenue: 1000000, remarks: "Good walk-in traffic" },
  { id: "R002", date: generateDate(0), dealerId: "D002", dealerName: "MAW Pokhara", agentId: "A005", agentName: "Elina Rai", enquiries: 8, testDrives: 3, bookings: 2, retail: 2, revenue: 1000000, remarks: "Holiday season boost" },
  { id: "R003", date: generateDate(1), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A002", agentName: "Binod Thapa", enquiries: 10, testDrives: 4, bookings: 2, retail: 1, revenue: 500000, remarks: "" },
  { id: "R004", date: generateDate(1), dealerId: "D003", dealerName: "MAW Lalitpur", agentId: "A008", agentName: "Hari Bhattarai", enquiries: 7, testDrives: 2, bookings: 1, retail: 1, revenue: 500000, remarks: "Test drive event" },
  { id: "R005", date: generateDate(2), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A001", agentName: "Anil Sharma", enquiries: 14, testDrives: 6, bookings: 4, retail: 3, revenue: 1500000, remarks: "Corporate client visit" },
  { id: "R006", date: generateDate(2), dealerId: "D005", dealerName: "MAW Biratnagar", agentId: "A011", agentName: "Kiran Tamang", enquiries: 9, testDrives: 4, bookings: 2, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R007", date: generateDate(3), dealerId: "D002", dealerName: "MAW Pokhara", agentId: "A006", agentName: "Fahim Ansari", enquiries: 11, testDrives: 5, bookings: 3, retail: 2, revenue: 1000000, remarks: "New model showcase" },
  { id: "R008", date: generateDate(3), dealerId: "D004", dealerName: "MAW Bhaktapur", agentId: "A010", agentName: "Jeevan Koirala", enquiries: 5, testDrives: 2, bookings: 1, retail: 0, revenue: 0, remarks: "Low footfall" },
  { id: "R009", date: generateDate(4), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A003", agentName: "Chandra Adhikari", enquiries: 9, testDrives: 3, bookings: 2, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R010", date: generateDate(4), dealerId: "D007", dealerName: "MAW Dharan", agentId: "A014", agentName: "Nisha Shrestha", enquiries: 8, testDrives: 3, bookings: 2, retail: 1, revenue: 500000, remarks: "" },
  { id: "R011", date: generateDate(5), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A001", agentName: "Anil Sharma", enquiries: 15, testDrives: 7, bookings: 5, retail: 4, revenue: 2000000, remarks: "Dasain festival demand" },
  { id: "R012", date: generateDate(5), dealerId: "D003", dealerName: "MAW Lalitpur", agentId: "A009", agentName: "Indira Magar", enquiries: 6, testDrives: 2, bookings: 1, retail: 1, revenue: 500000, remarks: "" },
  { id: "R013", date: generateDate(6), dealerId: "D002", dealerName: "MAW Pokhara", agentId: "A005", agentName: "Elina Rai", enquiries: 13, testDrives: 6, bookings: 3, retail: 3, revenue: 1500000, remarks: "" },
  { id: "R014", date: generateDate(7), dealerId: "D006", dealerName: "MAW Butwal", agentId: "A013", agentName: "Manish Pandey", enquiries: 4, testDrives: 1, bookings: 1, retail: 0, revenue: 0, remarks: "Below target" },
  { id: "R015", date: generateDate(7), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A002", agentName: "Binod Thapa", enquiries: 11, testDrives: 5, bookings: 3, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R016", date: generateDate(8), dealerId: "D005", dealerName: "MAW Biratnagar", agentId: "A012", agentName: "Laxmi Gurung", enquiries: 7, testDrives: 3, bookings: 2, retail: 1, revenue: 500000, remarks: "" },
  { id: "R017", date: generateDate(9), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A004", agentName: "Dipesh Karki", enquiries: 8, testDrives: 3, bookings: 2, retail: 1, revenue: 500000, remarks: "" },
  { id: "R018", date: generateDate(10), dealerId: "D003", dealerName: "MAW Lalitpur", agentId: "A008", agentName: "Hari Bhattarai", enquiries: 9, testDrives: 4, bookings: 2, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R019", date: generateDate(11), dealerId: "D007", dealerName: "MAW Dharan", agentId: "A014", agentName: "Nisha Shrestha", enquiries: 10, testDrives: 4, bookings: 3, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R020", date: generateDate(12), dealerId: "D002", dealerName: "MAW Pokhara", agentId: "A006", agentName: "Fahim Ansari", enquiries: 9, testDrives: 4, bookings: 2, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R021", date: generateDate(13), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A001", agentName: "Anil Sharma", enquiries: 13, testDrives: 5, bookings: 4, retail: 3, revenue: 1500000, remarks: "" },
  { id: "R022", date: generateDate(14), dealerId: "D004", dealerName: "MAW Bhaktapur", agentId: "A010", agentName: "Jeevan Koirala", enquiries: 6, testDrives: 2, bookings: 1, retail: 1, revenue: 500000, remarks: "" },
  { id: "R023", date: generateDate(15), dealerId: "D005", dealerName: "MAW Biratnagar", agentId: "A011", agentName: "Kiran Tamang", enquiries: 11, testDrives: 5, bookings: 3, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R024", date: generateDate(16), dealerId: "D008", dealerName: "MAW Birgunj", agentId: "A015", agentName: "Ojasvi Basnet", enquiries: 4, testDrives: 1, bookings: 1, retail: 0, revenue: 0, remarks: "Slow day" },
  { id: "R025", date: generateDate(17), dealerId: "D003", dealerName: "MAW Lalitpur", agentId: "A009", agentName: "Indira Magar", enquiries: 8, testDrives: 3, bookings: 2, retail: 1, revenue: 500000, remarks: "" },
  { id: "R026", date: generateDate(18), dealerId: "D002", dealerName: "MAW Pokhara", agentId: "A007", agentName: "Gita Poudel", enquiries: 7, testDrives: 2, bookings: 1, retail: 1, revenue: 500000, remarks: "" },
  { id: "R027", date: generateDate(19), dealerId: "D006", dealerName: "MAW Butwal", agentId: "A013", agentName: "Manish Pandey", enquiries: 5, testDrives: 2, bookings: 1, retail: 1, revenue: 500000, remarks: "" },
  { id: "R028", date: generateDate(20), dealerId: "D001", dealerName: "MAW Kathmandu Central", agentId: "A002", agentName: "Binod Thapa", enquiries: 12, testDrives: 6, bookings: 3, retail: 3, revenue: 1500000, remarks: "" },
  { id: "R029", date: generateDate(21), dealerId: "D007", dealerName: "MAW Dharan", agentId: "A014", agentName: "Nisha Shrestha", enquiries: 9, testDrives: 4, bookings: 2, retail: 2, revenue: 1000000, remarks: "" },
  { id: "R030", date: generateDate(22), dealerId: "D005", dealerName: "MAW Biratnagar", agentId: "A012", agentName: "Laxmi Gurung", enquiries: 8, testDrives: 3, bookings: 2, retail: 1, revenue: 500000, remarks: "" },
];

export const getDailyTrend = () => {
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const dateStr = d.toISOString().split("T")[0];
    const reports = dailyReports.filter(r => r.date === dateStr);
    return {
      date: dateStr.slice(5),
      enquiries: reports.reduce((s, r) => s + r.enquiries, 0) || Math.floor(Math.random() * 20) + 30,
      bookings: reports.reduce((s, r) => s + r.bookings, 0) || Math.floor(Math.random() * 8) + 10,
      retail: reports.reduce((s, r) => s + r.retail, 0) || Math.floor(Math.random() * 5) + 5,
    };
  });
  return last14;
};
