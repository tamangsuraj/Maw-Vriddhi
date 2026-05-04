export interface Dealer {
  id: string;
  name: string;
  location: string;
  type: "Dealer" | "COCO";
  totalEnquiries: number;
  testDrives: number;
  bookings: number;
  retail: number;
  conversionRate: number;
  targetMonthly: number;
  achievedMonthly: number;
  retailYTD: number;
  targetYTD: number;
  rank: number;
}

export const dealers: Dealer[] = [
  {
    id: "D001", name: "MAW (Naxal Showroom)", location: "Kathmandu", type: "COCO",
    totalEnquiries: 138, testDrives: 77, bookings: 29, retail: 14,
    conversionRate: 10.1, targetMonthly: 19, achievedMonthly: 14,
    retailYTD: 314, targetYTD: 316, rank: 1,
  },
  {
    id: "D002", name: "Carina Motors", location: "Nayabazar, Kathmandu", type: "Dealer",
    totalEnquiries: 20, testDrives: 14, bookings: 4, retail: 6,
    conversionRate: 30.0, targetMonthly: 11, achievedMonthly: 6,
    retailYTD: 50, targetYTD: 55, rank: 6,
  },
  {
    id: "D003", name: "Silver Moon", location: "Thasikhel, Lalitpur", type: "Dealer",
    totalEnquiries: 87, testDrives: 6, bookings: 8, retail: 16,
    conversionRate: 18.4, targetMonthly: 11, achievedMonthly: 16,
    retailYTD: 92, targetYTD: 65, rank: 3,
  },
  {
    id: "D004", name: "Bhattarai Brothers", location: "Pokhara", type: "Dealer",
    totalEnquiries: 53, testDrives: 22, bookings: 9, retail: 9,
    conversionRate: 17.0, targetMonthly: 11, achievedMonthly: 9,
    retailYTD: 49, targetYTD: 66, rank: 7,
  },
  {
    id: "D005", name: "Brisha Enterprise", location: "Bhaktapur", type: "Dealer",
    totalEnquiries: 36, testDrives: 17, bookings: 13, retail: 4,
    conversionRate: 11.1, targetMonthly: 12, achievedMonthly: 4,
    retailYTD: 106, targetYTD: 137, rank: 2,
  },
  {
    id: "D006", name: "Emrald Motors", location: "Butwal", type: "Dealer",
    totalEnquiries: 63, testDrives: 16, bookings: 9, retail: 8,
    conversionRate: 12.7, targetMonthly: 7, achievedMonthly: 8,
    retailYTD: 56, targetYTD: 55, rank: 5,
  },
  {
    id: "D007", name: "Narayani Autocorp", location: "Birgunj", type: "Dealer",
    totalEnquiries: 1, testDrives: 0, bookings: 0, retail: 0,
    conversionRate: 0.0, targetMonthly: 5, achievedMonthly: 0,
    retailYTD: 12, targetYTD: 30, rank: 14,
  },
  {
    id: "D008", name: "Mahabir Automobiles", location: "Biratnagar", type: "Dealer",
    totalEnquiries: 0, testDrives: 0, bookings: 0, retail: 0,
    conversionRate: 0.0, targetMonthly: 5, achievedMonthly: 0,
    retailYTD: 18, targetYTD: 28, rank: 13,
  },
  {
    id: "D009", name: "Euro Automobiles", location: "Chitwan", type: "Dealer",
    totalEnquiries: 188, testDrives: 30, bookings: 17, retail: 3,
    conversionRate: 1.6, targetMonthly: 10, achievedMonthly: 3,
    retailYTD: 62, targetYTD: 64, rank: 4,
  },
  {
    id: "D010", name: "Shrijana Motors", location: "Itahari", type: "Dealer",
    totalEnquiries: 40, testDrives: 21, bookings: 6, retail: 3,
    conversionRate: 7.5, targetMonthly: 7, achievedMonthly: 3,
    retailYTD: 22, targetYTD: 35, rank: 11,
  },
  {
    id: "D011", name: "Rapti Auto Mart", location: "Dang", type: "Dealer",
    totalEnquiries: 20, testDrives: 10, bookings: 3, retail: 0,
    conversionRate: 0.0, targetMonthly: 4, achievedMonthly: 0,
    retailYTD: 14, targetYTD: 22, rank: 12,
  },
  {
    id: "D012", name: "Panas Automotives", location: "Nepalgunj", type: "Dealer",
    totalEnquiries: 13, testDrives: 7, bookings: 0, retail: 0,
    conversionRate: 0.0, targetMonthly: 3, achievedMonthly: 0,
    retailYTD: 8, targetYTD: 18, rank: 12,
  },
  {
    id: "D013", name: "Birtamod Motors (COCO)", location: "Birtamod, Jhapa", type: "COCO",
    totalEnquiries: 14, testDrives: 5, bookings: 3, retail: 0,
    conversionRate: 0.0, targetMonthly: 4, achievedMonthly: 0,
    retailYTD: 10, targetYTD: 20, rank: 10,
  },
  {
    id: "D014", name: "Janakpur Motors (COCO)", location: "Janakpur", type: "COCO",
    totalEnquiries: 49, testDrives: 0, bookings: 0, retail: 0,
    conversionRate: 0.0, targetMonthly: 4, achievedMonthly: 0,
    retailYTD: 7, targetYTD: 22, rank: 9,
  },
];

export const getDealerById = (id: string) => dealers.find(d => d.id === id);
