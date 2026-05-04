export interface StockItem {
  id: string;
  model: string;
  variant: string;
  color: string;
  availableUnits: number;
  location: string;
  dealerId: string;
  dealerName: string;
  soldLast30Days: number;
  agingDays: number;
  agingBucket: string;
  category: "fast" | "slow" | "normal";
}

export const stock: StockItem[] = [
  { id: "S001", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "White", availableUnits: 32, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 3, agingDays: 131, agingBucket: "120-180 Days", category: "normal" },
  { id: "S002", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "Blue+White", availableUnits: 22, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 3, agingDays: 131, agingBucket: "120-180 Days", category: "normal" },
  { id: "S003", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "Silver", availableUnits: 18, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 2, agingDays: 118, agingBucket: "91-120 Days", category: "normal" },
  { id: "S004", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "Blue", availableUnits: 12, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 1, agingDays: 122, agingBucket: "120-180 Days", category: "normal" },
  { id: "S005", model: "NAMMI Box", variant: "E2 (50KW)", color: "White", availableUnits: 8, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 0, agingDays: 159, agingBucket: "120-180 Days", category: "slow" },
  { id: "S006", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "White", availableUnits: 3, location: "Carina Motors", dealerId: "D002", dealerName: "Carina Motors", soldLast30Days: 4, agingDays: 55, agingBucket: "31-60 Days", category: "fast" },
  { id: "S007", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "Blue+White", availableUnits: 1, location: "Brisha Enterprise", dealerId: "D005", dealerName: "Brisha Enterprise", soldLast30Days: 1, agingDays: 49, agingBucket: "31-60 Days", category: "normal" },
  { id: "S008", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "Silver", availableUnits: 2, location: "Emrald Motors", dealerId: "D006", dealerName: "Emrald Motors", soldLast30Days: 3, agingDays: 44, agingBucket: "31-60 Days", category: "fast" },
  { id: "S009", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "White", availableUnits: 1, location: "Narayani Autocorp", dealerId: "D007", dealerName: "Narayani Autocorp", soldLast30Days: 0, agingDays: 62, agingBucket: "61-90 Days", category: "slow" },
  { id: "S010", model: "NAMMI Box", variant: "E3 (49.5KW)", color: "Blue+White", availableUnits: 2, location: "Euro Automobiles", dealerId: "D009", dealerName: "Euro Automobiles", soldLast30Days: 2, agingDays: 38, agingBucket: "31-60 Days", category: "normal" },
  { id: "S011", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "White", availableUnits: 28, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 11, agingDays: 55, agingBucket: "31-60 Days", category: "fast" },
  { id: "S012", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "Silver", availableUnits: 21, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 11, agingDays: 55, agingBucket: "31-60 Days", category: "fast" },
  { id: "S013", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "Blue", availableUnits: 14, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 11, agingDays: 55, agingBucket: "31-60 Days", category: "fast" },
  { id: "S014", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "Green", availableUnits: 6, location: "Naxal Showroom", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 4, agingDays: 48, agingBucket: "31-60 Days", category: "normal" },
  { id: "S015", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "Silver", availableUnits: 2, location: "Carina Motors", dealerId: "D002", dealerName: "Carina Motors", soldLast30Days: 2, agingDays: 55, agingBucket: "31-60 Days", category: "normal" },
  { id: "S016", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "White", availableUnits: 1, location: "Silver Moon", dealerId: "D003", dealerName: "Silver Moon", soldLast30Days: 10, agingDays: 55, agingBucket: "31-60 Days", category: "fast" },
  { id: "S017", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "Silver", availableUnits: 2, location: "Bhattarai Brothers", dealerId: "D004", dealerName: "Bhattarai Brothers", soldLast30Days: 5, agingDays: 55, agingBucket: "31-60 Days", category: "fast" },
  { id: "S018", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "White", availableUnits: 1, location: "Brisha Enterprise", dealerId: "D005", dealerName: "Brisha Enterprise", soldLast30Days: 3, agingDays: 55, agingBucket: "31-60 Days", category: "fast" },
  { id: "S019", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "Silver", availableUnits: 2, location: "Narayani Autocorp", dealerId: "D007", dealerName: "Narayani Autocorp", soldLast30Days: 0, agingDays: 55, agingBucket: "31-60 Days", category: "slow" },
  { id: "S020", model: "NAMMI VIGO", variant: "E2+ (70KW)", color: "Blue+White", availableUnits: 2, location: "Euro Automobiles", dealerId: "D009", dealerName: "Euro Automobiles", soldLast30Days: 1, agingDays: 55, agingBucket: "31-60 Days", category: "normal" },
  { id: "S021", model: "SERES 3(S)", variant: "Premium-Facelift", color: "Grey", availableUnits: 1, location: "Sitapaila Workshop", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 0, agingDays: 271, agingBucket: "Above 180 Days", category: "slow" },
  { id: "S022", model: "SERES E502", variant: "E502 (180KM)", color: "White", availableUnits: 1, location: "Display - Naxal", dealerId: "D001", dealerName: "MAW (Naxal Showroom)", soldLast30Days: 0, agingDays: 404, agingBucket: "Above 365 Days", category: "slow" },
];

export const stockByModel = () => {
  const models = ["NAMMI Box", "NAMMI VIGO", "SERES 3(S)", "SERES E502"];
  return models.map(model => ({
    model,
    available: stock.filter(s => s.model === model).reduce((sum, s) => sum + s.availableUnits, 0),
    sold: stock.filter(s => s.model === model).reduce((sum, s) => sum + s.soldLast30Days, 0),
  }));
};
