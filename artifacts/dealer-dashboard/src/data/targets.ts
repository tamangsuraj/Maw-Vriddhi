export interface Target {
  dealerId: string;
  dealerName: string;
  enquiryTarget: number;
  bookingTarget: number;
  retailTarget: number;
  revenueTarget: number;
  enquiryMTD: number;
  bookingMTD: number;
  retailMTD: number;
  revenueMTD: number;
  enquiryYTD: number;
  bookingYTD: number;
  retailYTD: number;
  revenueYTD: number;
}

export const targets: Target[] = [
  { dealerId: "D001", dealerName: "MAW Kathmandu Central", enquiryTarget: 380, bookingTarget: 100, retailTarget: 75, revenueTarget: 37500000, enquiryMTD: 342, bookingMTD: 89, retailMTD: 67, revenueMTD: 33500000, enquiryYTD: 3950, bookingYTD: 1050, retailYTD: 788, revenueYTD: 394000000 },
  { dealerId: "D002", dealerName: "MAW Pokhara", enquiryTarget: 220, bookingTarget: 60, retailTarget: 45, revenueTarget: 22500000, enquiryMTD: 198, bookingMTD: 54, retailMTD: 41, revenueMTD: 20500000, enquiryYTD: 2300, bookingYTD: 635, retailYTD: 476, revenueYTD: 238000000 },
  { dealerId: "D003", dealerName: "MAW Lalitpur", enquiryTarget: 240, bookingTarget: 55, retailTarget: 40, revenueTarget: 20000000, enquiryMTD: 215, bookingMTD: 48, retailMTD: 35, revenueMTD: 17500000, enquiryYTD: 2510, bookingYTD: 578, retailYTD: 413, revenueYTD: 206500000 },
  { dealerId: "D004", dealerName: "MAW Bhaktapur", enquiryTarget: 150, bookingTarget: 38, retailTarget: 30, revenueTarget: 15000000, enquiryMTD: 134, bookingMTD: 31, retailMTD: 22, revenueMTD: 11000000, enquiryYTD: 1560, bookingYTD: 393, retailYTD: 256, revenueYTD: 128000000 },
  { dealerId: "D005", dealerName: "MAW Biratnagar", enquiryTarget: 180, bookingTarget: 48, retailTarget: 35, revenueTarget: 17500000, enquiryMTD: 167, bookingMTD: 42, retailMTD: 31, revenueMTD: 15500000, enquiryYTD: 1745, bookingYTD: 501, retailYTD: 364, revenueYTD: 182000000 },
  { dealerId: "D006", dealerName: "MAW Butwal", enquiryTarget: 130, bookingTarget: 32, retailTarget: 25, revenueTarget: 12500000, enquiryMTD: 112, bookingMTD: 26, retailMTD: 18, revenueMTD: 9000000, enquiryYTD: 1310, bookingYTD: 322, retailYTD: 211, revenueYTD: 105500000 },
  { dealerId: "D007", dealerName: "MAW Dharan", enquiryTarget: 160, bookingTarget: 42, retailTarget: 30, revenueTarget: 15000000, enquiryMTD: 143, bookingMTD: 38, retailMTD: 28, revenueMTD: 14000000, enquiryYTD: 1490, bookingYTD: 437, retailYTD: 326, revenueYTD: 163000000 },
  { dealerId: "D008", dealerName: "MAW Birgunj", enquiryTarget: 110, bookingTarget: 26, retailTarget: 20, revenueTarget: 10000000, enquiryMTD: 98, bookingMTD: 21, retailMTD: 14, revenueMTD: 7000000, enquiryYTD: 1020, bookingYTD: 248, retailYTD: 164, revenueYTD: 82000000 },
];
