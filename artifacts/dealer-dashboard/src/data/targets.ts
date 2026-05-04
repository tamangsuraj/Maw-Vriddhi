export interface Target {
  dealerId: string;
  dealerName: string;
  location: string;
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
  {
    dealerId: "D001", dealerName: "MAW (Naxal Showroom)", location: "Kathmandu",
    enquiryTarget: 180, bookingTarget: 50, retailTarget: 19, revenueTarget: 63460000,
    enquiryMTD: 138, bookingMTD: 29, retailMTD: 14, revenueMTD: 46760000,
    enquiryYTD: 1652, bookingYTD: 521, retailYTD: 314, revenueYTD: 1049020000,
  },
  {
    dealerId: "D002", dealerName: "Carina Motors", location: "Nayabazar, Kathmandu",
    enquiryTarget: 30, bookingTarget: 10, retailTarget: 11, revenueTarget: 36740000,
    enquiryMTD: 20, bookingMTD: 4, retailMTD: 6, revenueMTD: 20040000,
    enquiryYTD: 284, bookingYTD: 88, retailYTD: 50, revenueYTD: 167000000,
  },
  {
    dealerId: "D003", dealerName: "Silver Moon", location: "Thasikhel, Lalitpur",
    enquiryTarget: 80, bookingTarget: 18, retailTarget: 11, revenueTarget: 36740000,
    enquiryMTD: 87, bookingMTD: 8, retailMTD: 16, revenueMTD: 53440000,
    enquiryYTD: 752, bookingYTD: 168, retailYTD: 92, revenueYTD: 307240000,
  },
  {
    dealerId: "D004", dealerName: "Bhattarai Brothers", location: "Pokhara",
    enquiryTarget: 55, bookingTarget: 14, retailTarget: 11, revenueTarget: 36740000,
    enquiryMTD: 53, bookingMTD: 9, retailMTD: 9, revenueMTD: 30051000,
    enquiryYTD: 490, bookingYTD: 122, retailYTD: 49, revenueYTD: 163630000,
  },
  {
    dealerId: "D005", dealerName: "Brisha Enterprise", location: "Bhaktapur",
    enquiryTarget: 50, bookingTarget: 18, retailTarget: 12, revenueTarget: 40080000,
    enquiryMTD: 36, bookingMTD: 13, retailMTD: 4, revenueMTD: 13356000,
    enquiryYTD: 568, bookingYTD: 188, retailYTD: 106, revenueYTD: 353980000,
  },
  {
    dealerId: "D006", dealerName: "Emrald Motors", location: "Butwal",
    enquiryTarget: 60, bookingTarget: 14, retailTarget: 7, revenueTarget: 23380000,
    enquiryMTD: 63, bookingMTD: 9, retailMTD: 8, revenueMTD: 26712000,
    enquiryYTD: 518, bookingYTD: 112, retailYTD: 56, revenueYTD: 186964000,
  },
  {
    dealerId: "D007", dealerName: "Narayani Autocorp", location: "Birgunj",
    enquiryTarget: 10, bookingTarget: 5, retailTarget: 5, revenueTarget: 16700000,
    enquiryMTD: 1, bookingMTD: 0, retailMTD: 0, revenueMTD: 0,
    enquiryYTD: 84, bookingYTD: 22, retailYTD: 12, revenueYTD: 40068000,
  },
  {
    dealerId: "D008", dealerName: "Mahabir Automobiles", location: "Biratnagar",
    enquiryTarget: 10, bookingTarget: 5, retailTarget: 5, revenueTarget: 16700000,
    enquiryMTD: 0, bookingMTD: 0, retailMTD: 0, revenueMTD: 0,
    enquiryYTD: 62, bookingYTD: 16, retailYTD: 18, revenueYTD: 60102000,
  },
  {
    dealerId: "D009", dealerName: "Euro Automobiles", location: "Chitwan",
    enquiryTarget: 120, bookingTarget: 22, retailTarget: 10, revenueTarget: 33400000,
    enquiryMTD: 188, bookingMTD: 17, retailMTD: 3, revenueMTD: 10017000,
    enquiryYTD: 1128, bookingYTD: 186, retailYTD: 62, revenueYTD: 207052000,
  },
  {
    dealerId: "D010", dealerName: "Shrijana Motors", location: "Itahari",
    enquiryTarget: 40, bookingTarget: 10, retailTarget: 7, revenueTarget: 23380000,
    enquiryMTD: 40, bookingMTD: 6, retailMTD: 3, revenueMTD: 10017000,
    enquiryYTD: 340, bookingYTD: 72, retailYTD: 22, revenueYTD: 73458000,
  },
  {
    dealerId: "D011", dealerName: "Rapti Auto Mart", location: "Dang",
    enquiryTarget: 20, bookingTarget: 6, retailTarget: 4, revenueTarget: 13360000,
    enquiryMTD: 20, bookingMTD: 3, retailMTD: 0, revenueMTD: 0,
    enquiryYTD: 148, bookingYTD: 46, retailYTD: 14, revenueYTD: 46746000,
  },
  {
    dealerId: "D012", dealerName: "Panas Automotives", location: "Nepalgunj",
    enquiryTarget: 15, bookingTarget: 4, retailTarget: 3, revenueTarget: 10020000,
    enquiryMTD: 13, bookingMTD: 0, retailMTD: 0, revenueMTD: 0,
    enquiryYTD: 96, bookingYTD: 28, retailYTD: 8, revenueYTD: 26712000,
  },
  {
    dealerId: "D013", dealerName: "Birtamod Motors (COCO)", location: "Birtamod",
    enquiryTarget: 18, bookingTarget: 5, retailTarget: 4, revenueTarget: 13360000,
    enquiryMTD: 14, bookingMTD: 3, retailMTD: 0, revenueMTD: 0,
    enquiryYTD: 112, bookingYTD: 38, retailYTD: 10, revenueYTD: 33390000,
  },
  {
    dealerId: "D014", dealerName: "Janakpur Motors (COCO)", location: "Janakpur",
    enquiryTarget: 20, bookingTarget: 5, retailTarget: 4, revenueTarget: 13360000,
    enquiryMTD: 49, bookingMTD: 0, retailMTD: 0, revenueMTD: 0,
    enquiryYTD: 88, bookingYTD: 22, retailYTD: 7, revenueYTD: 23373000,
  },
];
