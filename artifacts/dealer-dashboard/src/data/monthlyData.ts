export interface MonthlyPerformance {
  month: string;
  nepaliMonth: string;
  target: number;
  achieved: number;
  achievementPct: number;
  revenueCollected: number;
  revenueTarget: number;
}

export interface ModelMonthly {
  month: string;
  nepaliMonth: string;
  nammiE3Target: number;
  nammiE3Ach: number;
  nammiE2PlusTarget: number;
  nammiE2PlusAch: number;
  seresTarget: number;
  seresAch: number;
  hunterTarget: number;
  hunterAch: number;
}

export const monthlyPerformance: MonthlyPerformance[] = [
  { month: "Shr", nepaliMonth: "Shrawan 2082",   target: 40,  achieved: 36,  achievementPct: 90.0,  revenueCollected: 177,  revenueTarget: 231 },
  { month: "Bha", nepaliMonth: "Bhadra 2082",    target: 105, achieved: 62,  achievementPct: 59.0,  revenueCollected: 140,  revenueTarget: 192 },
  { month: "Ash", nepaliMonth: "Ashwin 2082",    target: 101, achieved: 142, achievementPct: 140.6, revenueCollected: 165,  revenueTarget: 205 },
  { month: "Kar", nepaliMonth: "Kartik 2082",    target: 154, achieved: 100, achievementPct: 64.9,  revenueCollected: 143,  revenueTarget: 220 },
  { month: "Man", nepaliMonth: "Mangsir 2082",   target: 166, achieved: 121, achievementPct: 72.9,  revenueCollected: 171,  revenueTarget: 158 },
  { month: "Pou", nepaliMonth: "Poush 2082",     target: 105, achieved: 92,  achievementPct: 87.6,  revenueCollected: 305,  revenueTarget: 398 },
  { month: "Mag", nepaliMonth: "Magh 2082",      target: 91,  achieved: 87,  achievementPct: 95.6,  revenueCollected: 282,  revenueTarget: 440 },
  { month: "Fal", nepaliMonth: "Falgun 2082",    target: 90,  achieved: 93,  achievementPct: 103.3, revenueCollected: 174,  revenueTarget: 469 },
  { month: "Cha", nepaliMonth: "Chaitra 2082",   target: 76,  achieved: 107, achievementPct: 140.8, revenueCollected: 354,  revenueTarget: 552 },
  { month: "Bai", nepaliMonth: "Baisakh 2083",   target: 101, achieved: 64,  achievementPct: 63.4,  revenueCollected: 181,  revenueTarget: 221 },
];

export const modelMonthly: ModelMonthly[] = [
  { month: "Shr", nepaliMonth: "Shrawan",  nammiE3Target: 34, nammiE3Ach: 28, nammiE2PlusTarget: 0,  nammiE2PlusAch: 0,  seresTarget: 2,  seresAch: 3,  hunterTarget: 3, hunterAch: 3  },
  { month: "Bha", nepaliMonth: "Bhadra",   nammiE3Target: 75, nammiE3Ach: 47, nammiE2PlusTarget: 5,  nammiE2PlusAch: 4,  seresTarget: 14, seresAch: 7,  hunterTarget: 2, hunterAch: 0  },
  { month: "Ash", nepaliMonth: "Ashwin",   nammiE3Target: 75, nammiE3Ach: 100,nammiE2PlusTarget: 0,  nammiE2PlusAch: 32, seresTarget: 14, seresAch: 10, hunterTarget: 2, hunterAch: 0  },
  { month: "Kar", nepaliMonth: "Kartik",   nammiE3Target: 55, nammiE3Ach: 34, nammiE2PlusTarget: 75, nammiE2PlusAch: 57, seresTarget: 14, seresAch: 7,  hunterTarget: 2, hunterAch: 0  },
  { month: "Man", nepaliMonth: "Mangsir",  nammiE3Target: 36, nammiE3Ach: 36, nammiE2PlusTarget: 108,nammiE2PlusAch: 74, seresTarget: 8,  seresAch: 9,  hunterTarget: 0, hunterAch: 1  },
  { month: "Pou", nepaliMonth: "Poush",    nammiE3Target: 25, nammiE3Ach: 23, nammiE2PlusTarget: 64, nammiE2PlusAch: 59, seresTarget: 6,  seresAch: 7,  hunterTarget: 0, hunterAch: 0  },
  { month: "Mag", nepaliMonth: "Magh",     nammiE3Target: 26, nammiE3Ach: 31, nammiE2PlusTarget: 56, nammiE2PlusAch: 51, seresTarget: 0,  seresAch: 3,  hunterTarget: 0, hunterAch: 0  },
  { month: "Fal", nepaliMonth: "Falgun",   nammiE3Target: 32, nammiE3Ach: 36, nammiE2PlusTarget: 49, nammiE2PlusAch: 55, seresTarget: 0,  seresAch: 0,  hunterTarget: 0, hunterAch: 0  },
  { month: "Cha", nepaliMonth: "Chaitra",  nammiE3Target: 21, nammiE3Ach: 39, nammiE2PlusTarget: 50, nammiE2PlusAch: 63, seresTarget: 0,  seresAch: 3,  hunterTarget: 0, hunterAch: 0  },
  { month: "Bai", nepaliMonth: "Baisakh",  nammiE3Target: 37, nammiE3Ach: 24, nammiE2PlusTarget: 58, nammiE2PlusAch: 39, seresTarget: 0,  seresAch: 1,  hunterTarget: 0, hunterAch: 0  },
];

export interface DealerMonthly {
  dealer: string;
  location: string;
  nammiBoxTarget: number;
  nammiBoxAch: number;
  nammi06Target: number;
  nammi06Ach: number;
  totalTarget: number;
  totalAch: number;
  achPct: number;
}

export const dealerYTD: DealerMonthly[] = [
  { dealer: "MAW",         location: "Kathmandu", nammiBoxTarget: 131, nammiBoxAch: 146, nammi06Target: 138, nammi06Ach: 118, totalTarget: 316, totalAch: 314, achPct: 99.4 },
  { dealer: "Carina",      location: "Kathmandu", nammiBoxTarget: 55,  nammiBoxAch: 24,  nammi06Target: 57,  nammi06Ach: 26,  totalTarget: 116, totalAch: 50,  achPct: 43.1 },
  { dealer: "Silver Moon", location: "Lalitpur",  nammiBoxTarget: 65,  nammiBoxAch: 32,  nammi06Target: 67,  nammi06Ach: 58,  totalTarget: 136, totalAch: 92,  achPct: 67.6 },
  { dealer: "Brisha",      location: "Bhaktapur", nammiBoxTarget: 68,  nammiBoxAch: 57,  nammi06Target: 69,  nammi06Ach: 48,  totalTarget: 141, totalAch: 106, achPct: 75.2 },
  { dealer: "Euro",        location: "Chitwan",   nammiBoxTarget: 37,  nammiBoxAch: 30,  nammi06Target: 61,  nammi06Ach: 32,  totalTarget: 101, totalAch: 62,  achPct: 61.4 },
  { dealer: "Emrald",      location: "Butwal",    nammiBoxTarget: 27,  nammiBoxAch: 32,  nammi06Target: 28,  nammi06Ach: 23,  totalTarget: 56,  totalAch: 55,  achPct: 98.2 },
  { dealer: "Bhattarai",   location: "Pokhara",   nammiBoxTarget: 30,  nammiBoxAch: 7,   nammi06Target: 35,  nammi06Ach: 40,  totalTarget: 66,  totalAch: 49,  achPct: 74.2 },
];

export interface DealerBaisakhData {
  dealer: string;
  walkIn: number;
  digital: number;
  telephone: number;
  fieldActivity: number;
  referral: number;
  totalEnquiry: number;
  testDrive: number;
  monthBooking: number;
  fullBooking: number;
  retail: number;
}

export const baisakhNammiBox: DealerBaisakhData[] = [
  { dealer: "MAW",              walkIn: 39, digital: 6,  telephone: 3,  fieldActivity: 7,  referral: 1,  totalEnquiry: 56,  testDrive: 37, monthBooking: 8,  fullBooking: 13, retail: 3  },
  { dealer: "Carina",           walkIn: 5,  digital: 1,  telephone: 0,  fieldActivity: 0,  referral: 0,  totalEnquiry: 6,   testDrive: 5,  monthBooking: 1,  fullBooking: 1,  retail: 4  },
  { dealer: "Silver Moon",      walkIn: 13, digital: 25, telephone: 2,  fieldActivity: 0,  referral: 1,  totalEnquiry: 41,  testDrive: 3,  monthBooking: 4,  fullBooking: 4,  retail: 6  },
  { dealer: "Bhattarai",        walkIn: 8,  digital: 0,  telephone: 2,  fieldActivity: 5,  referral: 1,  totalEnquiry: 16,  testDrive: 5,  monthBooking: 3,  fullBooking: 3,  retail: 4  },
  { dealer: "Brisha",           walkIn: 0,  digital: 4,  telephone: 0,  fieldActivity: 0,  referral: 0,  totalEnquiry: 4,   testDrive: 4,  monthBooking: 2,  fullBooking: 8,  retail: 1  },
  { dealer: "Emrald",           walkIn: 14, digital: 2,  telephone: 6,  fieldActivity: 0,  referral: 2,  totalEnquiry: 24,  testDrive: 4,  monthBooking: 4,  fullBooking: 3,  retail: 3  },
  { dealer: "Birgunj",          walkIn: 0,  digital: 0,  telephone: 0,  fieldActivity: 0,  referral: 0,  totalEnquiry: 0,   testDrive: 0,  monthBooking: 0,  fullBooking: 0,  retail: 0  },
  { dealer: "Biratnagar",       walkIn: 0,  digital: 0,  telephone: 0,  fieldActivity: 0,  referral: 0,  totalEnquiry: 0,   testDrive: 0,  monthBooking: 0,  fullBooking: 0,  retail: 0  },
  { dealer: "Euro (Chitwan)",   walkIn: 18, digital: 2,  telephone: 0,  fieldActivity: 74, referral: 2,  totalEnquiry: 96,  testDrive: 14, monthBooking: 12, fullBooking: 12, retail: 2  },
  { dealer: "Itahari",          walkIn: 14, digital: 2,  telephone: 1,  fieldActivity: 1,  referral: 0,  totalEnquiry: 18,  testDrive: 20, monthBooking: 2,  fullBooking: 5,  retail: 1  },
  { dealer: "Dang",             walkIn: 6,  digital: 0,  telephone: 1,  fieldActivity: 0,  referral: 2,  totalEnquiry: 9,   testDrive: 8,  monthBooking: 2,  fullBooking: 6,  retail: 0  },
  { dealer: "Nepalgunj",        walkIn: 8,  digital: 1,  telephone: 1,  fieldActivity: 0,  referral: 1,  totalEnquiry: 11,  testDrive: 7,  monthBooking: 0,  fullBooking: 3,  retail: 0  },
  { dealer: "Birtamod",         walkIn: 5,  digital: 2,  telephone: 0,  fieldActivity: 0,  referral: 1,  totalEnquiry: 8,   testDrive: 5,  monthBooking: 2,  fullBooking: 3,  retail: 0  },
  { dealer: "Janakpur",         walkIn: 5,  digital: 0,  telephone: 1,  fieldActivity: 16, referral: 0,  totalEnquiry: 21,  testDrive: 0,  monthBooking: 0,  fullBooking: 0,  retail: 0  },
];

export const baisakhNammiVigo: DealerBaisakhData[] = [
  { dealer: "MAW",              walkIn: 55, digital: 5,  telephone: 5,  fieldActivity: 7,  referral: 10, totalEnquiry: 82,  testDrive: 40, monthBooking: 21, fullBooking: 23, retail: 11 },
  { dealer: "Carina",           walkIn: 10, digital: 3,  telephone: 0,  fieldActivity: 0,  referral: 1,  totalEnquiry: 14,  testDrive: 9,  monthBooking: 3,  fullBooking: 5,  retail: 2  },
  { dealer: "Silver Moon",      walkIn: 8,  digital: 34, telephone: 4,  fieldActivity: 0,  referral: 0,  totalEnquiry: 46,  testDrive: 3,  monthBooking: 4,  fullBooking: 6,  retail: 10 },
  { dealer: "Bhattarai",        walkIn: 19, digital: 4,  telephone: 3,  fieldActivity: 11, referral: 0,  totalEnquiry: 37,  testDrive: 17, monthBooking: 6,  fullBooking: 8,  retail: 5  },
  { dealer: "Brisha",           walkIn: 12, digital: 15, telephone: 4,  fieldActivity: 0,  referral: 1,  totalEnquiry: 32,  testDrive: 13, monthBooking: 11, fullBooking: 11, retail: 3  },
  { dealer: "Emrald",           walkIn: 32, digital: 3,  telephone: 2,  fieldActivity: 0,  referral: 2,  totalEnquiry: 39,  testDrive: 12, monthBooking: 5,  fullBooking: 4,  retail: 5  },
  { dealer: "Birgunj",          walkIn: 0,  digital: 1,  telephone: 0,  fieldActivity: 0,  referral: 0,  totalEnquiry: 1,   testDrive: 0,  monthBooking: 0,  fullBooking: 0,  retail: 0  },
  { dealer: "Biratnagar",       walkIn: 0,  digital: 0,  telephone: 0,  fieldActivity: 0,  referral: 0,  totalEnquiry: 0,   testDrive: 0,  monthBooking: 0,  fullBooking: 0,  retail: 0  },
  { dealer: "Euro (Chitwan)",   walkIn: 17, digital: 5,  telephone: 1,  fieldActivity: 67, referral: 2,  totalEnquiry: 92,  testDrive: 16, monthBooking: 5,  fullBooking: 5,  retail: 1  },
  { dealer: "Itahari",          walkIn: 16, digital: 3,  telephone: 0,  fieldActivity: 3,  referral: 0,  totalEnquiry: 22,  testDrive: 1,  monthBooking: 4,  fullBooking: 3,  retail: 2  },
  { dealer: "Dang",             walkIn: 9,  digital: 0,  telephone: 1,  fieldActivity: 0,  referral: 1,  totalEnquiry: 11,  testDrive: 2,  monthBooking: 1,  fullBooking: 3,  retail: 0  },
  { dealer: "Nepalgunj",        walkIn: 2,  digital: 0,  telephone: 0,  fieldActivity: 0,  referral: 0,  totalEnquiry: 2,   testDrive: 0,  monthBooking: 0,  fullBooking: 3,  retail: 0  },
  { dealer: "Birtamod",         walkIn: 1,  digital: 3,  telephone: 2,  fieldActivity: 0,  referral: 0,  totalEnquiry: 6,   testDrive: 0,  monthBooking: 1,  fullBooking: 3,  retail: 0  },
  { dealer: "Janakpur",         walkIn: 11, digital: 0,  telephone: 3,  fieldActivity: 14, referral: 0,  totalEnquiry: 28,  testDrive: 0,  monthBooking: 0,  fullBooking: 3,  retail: 0  },
];

export const baisakhSeres: DealerBaisakhData[] = [
  { dealer: "MAW",   walkIn: 9, digital: 0, telephone: 0, fieldActivity: 0, referral: 0, totalEnquiry: 9, testDrive: 1, monthBooking: 0, fullBooking: 3, retail: 1 },
];

export const pipelineFunnel = [
  { stage: "Total Enquiries",  count: 6949, fill: "#3b82f6" },
  { stage: "Test Drives",      count: 1823, fill: "#8b5cf6" },
  { stage: "Bookings (Full)",  count: 1529, fill: "#f59e0b" },
  { stage: "Delivered",        count: 481,  fill: "#10b981" },
  { stage: "Cancelled",        count: 287,  fill: "#ef4444" },
];

export const pipelineByMonth = [
  { month: "Shr", enquiries: 180, bookings: 42, delivered: 36, dropouts: 58 },
  { month: "Bha", enquiries: 820, bookings: 188, delivered: 62, dropouts: 57 },
  { month: "Ash", enquiries: 1240, bookings: 295, delivered: 142, dropouts: 64 },
  { month: "Kar", enquiries: 890, bookings: 210, delivered: 100, dropouts: 76 },
  { month: "Man", enquiries: 940, bookings: 185, delivered: 121, dropouts: 108 },
  { month: "Pou", enquiries: 760, bookings: 162, delivered: 92, dropouts: 115 },
  { month: "Mag", enquiries: 680, bookings: 148, delivered: 87, dropouts: 145 },
  { month: "Fal", enquiries: 620, bookings: 135, delivered: 93, dropouts: 107 },
  { month: "Cha", enquiries: 570, bookings: 142, delivered: 107, dropouts: 89 },
  { month: "Bai", enquiries: 732, bookings: 178, delivered: 63, dropouts: 24 },
];
