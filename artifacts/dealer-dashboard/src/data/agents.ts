export interface Agent {
  id: string;
  name: string;
  dealerId: string;
  dealerName: string;
  enquiries: number;
  testDrives: number;
  bookings: number;
  retail: number;
  pipelineCount: number;
  revenue: number;
  targetMonthly: number;
  achievedMonthly: number;
  rank: number;
}

export const agents: Agent[] = [
  {
    id: "A001", name: "Sujita Phuyal", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",
    enquiries: 63, testDrives: 28, bookings: 18, retail: 124,
    pipelineCount: 53, revenue: 407160000,
    targetMonthly: 15, achievedMonthly: 15, rank: 1,
  },
  {
    id: "A002", name: "Priya Khadka", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",
    enquiries: 54, testDrives: 24, bookings: 16, retail: 115,
    pipelineCount: 42, revenue: 378050000,
    targetMonthly: 14, achievedMonthly: 14, rank: 2,
  },
  {
    id: "A003", name: "Bimal Dahal", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",
    enquiries: 48, testDrives: 20, bookings: 14, retail: 110,
    pipelineCount: 33, revenue: 361050000,
    targetMonthly: 12, achievedMonthly: 12, rank: 3,
  },
  {
    id: "A004", name: "Arjun Dhungana", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",
    enquiries: 42, testDrives: 18, bookings: 12, retail: 72,
    pipelineCount: 32, revenue: 236520000,
    targetMonthly: 8, achievedMonthly: 8, rank: 4,
  },
  {
    id: "A005", name: "Sushil Khadka", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",
    enquiries: 56, testDrives: 22, bookings: 11, retail: 31,
    pipelineCount: 48, revenue: 101849000,
    targetMonthly: 6, achievedMonthly: 5, rank: 5,
  },
  {
    id: "A006", name: "Sushila Pandey", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",
    enquiries: 22, testDrives: 8, bookings: 5, retail: 17,
    pipelineCount: 8, revenue: 55843000,
    targetMonthly: 4, achievedMonthly: 3, rank: 6,
  },
  {
    id: "A007", name: "Sahil Shrestha", dealerId: "D001", dealerName: "MAW (Naxal Showroom)",
    enquiries: 38, testDrives: 14, bookings: 7, retail: 12,
    pipelineCount: 35, revenue: 39396000,
    targetMonthly: 3, achievedMonthly: 2, rank: 7,
  },
];
