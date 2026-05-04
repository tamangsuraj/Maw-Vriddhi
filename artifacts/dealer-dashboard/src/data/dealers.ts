export interface Dealer {
  id: string;
  name: string;
  location: string;
  totalEnquiries: number;
  bookings: number;
  retail: number;
  conversionRate: number;
  targetMonthly: number;
  achievedMonthly: number;
  rank: number;
}

export const dealers: Dealer[] = [
  { id: "D001", name: "MAW Kathmandu Central", location: "Kathmandu", totalEnquiries: 342, bookings: 89, retail: 67, conversionRate: 19.6, targetMonthly: 75, achievedMonthly: 67, rank: 1 },
  { id: "D002", name: "MAW Pokhara", location: "Pokhara", totalEnquiries: 198, bookings: 54, retail: 41, conversionRate: 20.7, targetMonthly: 45, achievedMonthly: 41, rank: 2 },
  { id: "D003", name: "MAW Lalitpur", location: "Lalitpur", totalEnquiries: 215, bookings: 48, retail: 35, conversionRate: 16.3, targetMonthly: 40, achievedMonthly: 35, rank: 3 },
  { id: "D004", name: "MAW Bhaktapur", location: "Bhaktapur", totalEnquiries: 134, bookings: 31, retail: 22, conversionRate: 16.4, targetMonthly: 30, achievedMonthly: 22, rank: 6 },
  { id: "D005", name: "MAW Biratnagar", location: "Biratnagar", totalEnquiries: 167, bookings: 42, retail: 31, conversionRate: 18.6, targetMonthly: 35, achievedMonthly: 31, rank: 4 },
  { id: "D006", name: "MAW Butwal", location: "Butwal", totalEnquiries: 112, bookings: 26, retail: 18, conversionRate: 16.1, targetMonthly: 25, achievedMonthly: 18, rank: 7 },
  { id: "D007", name: "MAW Dharan", location: "Dharan", totalEnquiries: 143, bookings: 38, retail: 28, conversionRate: 19.6, targetMonthly: 30, achievedMonthly: 28, rank: 5 },
  { id: "D008", name: "MAW Birgunj", location: "Birgunj", totalEnquiries: 98, bookings: 21, retail: 14, conversionRate: 14.3, targetMonthly: 20, achievedMonthly: 14, rank: 8 },
];

export const getDealerById = (id: string) => dealers.find(d => d.id === id);
