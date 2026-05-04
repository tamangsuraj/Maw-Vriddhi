export interface Agent {
  id: string;
  name: string;
  dealerId: string;
  dealerName: string;
  enquiries: number;
  testDrives: number;
  bookings: number;
  retail: number;
  revenue: number;
  targetMonthly: number;
  achievedMonthly: number;
  rank: number;
}

export const agents: Agent[] = [
  { id: "A001", name: "Anil Sharma", dealerId: "D001", dealerName: "MAW Kathmandu Central", enquiries: 78, testDrives: 32, bookings: 22, retail: 17, revenue: 8500000, targetMonthly: 18, achievedMonthly: 17, rank: 1 },
  { id: "A002", name: "Binod Thapa", dealerId: "D001", dealerName: "MAW Kathmandu Central", enquiries: 65, testDrives: 28, bookings: 18, retail: 14, revenue: 7000000, targetMonthly: 15, achievedMonthly: 14, rank: 2 },
  { id: "A003", name: "Chandra Adhikari", dealerId: "D001", dealerName: "MAW Kathmandu Central", enquiries: 55, testDrives: 22, bookings: 15, retail: 11, revenue: 5500000, targetMonthly: 13, achievedMonthly: 11, rank: 4 },
  { id: "A004", name: "Dipesh Karki", dealerId: "D001", dealerName: "MAW Kathmandu Central", enquiries: 48, testDrives: 19, bookings: 12, retail: 9, revenue: 4500000, targetMonthly: 10, achievedMonthly: 9, rank: 6 },
  { id: "A005", name: "Elina Rai", dealerId: "D002", dealerName: "MAW Pokhara", enquiries: 72, testDrives: 30, bookings: 20, retail: 16, revenue: 8000000, targetMonthly: 16, achievedMonthly: 16, rank: 3 },
  { id: "A006", name: "Fahim Ansari", dealerId: "D002", dealerName: "MAW Pokhara", enquiries: 58, testDrives: 24, bookings: 16, retail: 13, revenue: 6500000, targetMonthly: 14, achievedMonthly: 13, rank: 5 },
  { id: "A007", name: "Gita Poudel", dealerId: "D002", dealerName: "MAW Pokhara", enquiries: 44, testDrives: 17, bookings: 11, retail: 8, revenue: 4000000, targetMonthly: 10, achievedMonthly: 8, rank: 9 },
  { id: "A008", name: "Hari Bhattarai", dealerId: "D003", dealerName: "MAW Lalitpur", enquiries: 62, testDrives: 25, bookings: 17, retail: 12, revenue: 6000000, targetMonthly: 14, achievedMonthly: 12, rank: 7 },
  { id: "A009", name: "Indira Magar", dealerId: "D003", dealerName: "MAW Lalitpur", enquiries: 53, testDrives: 21, bookings: 14, retail: 10, revenue: 5000000, targetMonthly: 12, achievedMonthly: 10, rank: 8 },
  { id: "A010", name: "Jeevan Koirala", dealerId: "D004", dealerName: "MAW Bhaktapur", enquiries: 45, testDrives: 18, bookings: 11, retail: 8, revenue: 4000000, targetMonthly: 10, achievedMonthly: 8, rank: 10 },
  { id: "A011", name: "Kiran Tamang", dealerId: "D005", dealerName: "MAW Biratnagar", enquiries: 68, testDrives: 27, bookings: 19, retail: 14, revenue: 7000000, targetMonthly: 15, achievedMonthly: 14, rank: 4 },
  { id: "A012", name: "Laxmi Gurung", dealerId: "D005", dealerName: "MAW Biratnagar", enquiries: 52, testDrives: 20, bookings: 13, retail: 10, revenue: 5000000, targetMonthly: 11, achievedMonthly: 10, rank: 8 },
  { id: "A013", name: "Manish Pandey", dealerId: "D006", dealerName: "MAW Butwal", enquiries: 42, testDrives: 16, bookings: 10, retail: 7, revenue: 3500000, targetMonthly: 9, achievedMonthly: 7, rank: 12 },
  { id: "A014", name: "Nisha Shrestha", dealerId: "D007", dealerName: "MAW Dharan", enquiries: 61, testDrives: 24, bookings: 17, retail: 13, revenue: 6500000, targetMonthly: 14, achievedMonthly: 13, rank: 5 },
  { id: "A015", name: "Ojasvi Basnet", dealerId: "D008", dealerName: "MAW Birgunj", enquiries: 38, testDrives: 14, bookings: 9, retail: 6, revenue: 3000000, targetMonthly: 8, achievedMonthly: 6, rank: 14 },
];
