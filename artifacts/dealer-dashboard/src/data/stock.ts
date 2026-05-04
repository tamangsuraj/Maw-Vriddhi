export interface StockItem {
  id: string;
  model: string;
  variant: string;
  color: string;
  availableUnits: number;
  location: string;
  dealerId: string;
  soldLast30Days: number;
  category: "fast" | "slow" | "normal";
}

export const stock: StockItem[] = [
  { id: "S001", model: "City", variant: "V CVT", color: "Lunar Silver", availableUnits: 8, location: "Kathmandu", dealerId: "D001", soldLast30Days: 12, category: "fast" },
  { id: "S002", model: "City", variant: "VX CVT", color: "Platinum White", availableUnits: 5, location: "Kathmandu", dealerId: "D001", soldLast30Days: 10, category: "fast" },
  { id: "S003", model: "City", variant: "V MT", color: "Radiant Red", availableUnits: 3, location: "Pokhara", dealerId: "D002", soldLast30Days: 7, category: "fast" },
  { id: "S004", model: "City", variant: "S MT", color: "Meteoroid Gray", availableUnits: 12, location: "Lalitpur", dealerId: "D003", soldLast30Days: 4, category: "normal" },
  { id: "S005", model: "Civic", variant: "RS Turbo", color: "Sonic Gray Pearl", availableUnits: 2, location: "Kathmandu", dealerId: "D001", soldLast30Days: 8, category: "fast" },
  { id: "S006", model: "Civic", variant: "V Turbo", color: "Ignite Red", availableUnits: 4, location: "Kathmandu", dealerId: "D001", soldLast30Days: 6, category: "fast" },
  { id: "S007", model: "Civic", variant: "RS Turbo", color: "Platinum White", availableUnits: 1, location: "Pokhara", dealerId: "D002", soldLast30Days: 5, category: "fast" },
  { id: "S008", model: "Civic", variant: "E MT", color: "Lunar Silver", availableUnits: 9, location: "Biratnagar", dealerId: "D005", soldLast30Days: 2, category: "slow" },
  { id: "S009", model: "HR-V", variant: "V CVT", color: "Platinum White", availableUnits: 6, location: "Kathmandu", dealerId: "D001", soldLast30Days: 9, category: "fast" },
  { id: "S010", model: "HR-V", variant: "RS CVT", color: "Aegean Blue", availableUnits: 3, location: "Lalitpur", dealerId: "D003", soldLast30Days: 7, category: "fast" },
  { id: "S011", model: "HR-V", variant: "SV CVT", color: "Meteoroid Gray", availableUnits: 11, location: "Bhaktapur", dealerId: "D004", soldLast30Days: 3, category: "normal" },
  { id: "S012", model: "HR-V", variant: "V CVT", color: "Radiant Red", availableUnits: 14, location: "Butwal", dealerId: "D006", soldLast30Days: 2, category: "slow" },
  { id: "S013", model: "CR-V", variant: "VTi-LX", color: "Sonic Gray Pearl", availableUnits: 4, location: "Kathmandu", dealerId: "D001", soldLast30Days: 5, category: "normal" },
  { id: "S014", model: "CR-V", variant: "VTi-S", color: "Aegean Blue", availableUnits: 2, location: "Pokhara", dealerId: "D002", soldLast30Days: 4, category: "normal" },
  { id: "S015", model: "CR-V", variant: "VTi-LX", color: "Platinum White", availableUnits: 7, location: "Biratnagar", dealerId: "D005", soldLast30Days: 3, category: "normal" },
  { id: "S016", model: "CR-V", variant: "VTi", color: "Radiant Red", availableUnits: 16, location: "Birgunj", dealerId: "D008", soldLast30Days: 1, category: "slow" },
  { id: "S017", model: "WR-V", variant: "V CVT", color: "Platinum White", availableUnits: 9, location: "Kathmandu", dealerId: "D001", soldLast30Days: 11, category: "fast" },
  { id: "S018", model: "WR-V", variant: "RS CVT", color: "Lunar Silver", availableUnits: 5, location: "Lalitpur", dealerId: "D003", soldLast30Days: 8, category: "fast" },
  { id: "S019", model: "WR-V", variant: "V MT", color: "Meteoroid Gray", availableUnits: 13, location: "Dharan", dealerId: "D007", soldLast30Days: 4, category: "normal" },
  { id: "S020", model: "WR-V", variant: "SV MT", color: "Aegean Blue", availableUnits: 18, location: "Butwal", dealerId: "D006", soldLast30Days: 2, category: "slow" },
  { id: "S021", model: "Amaze", variant: "VX CVT", color: "Radiant Red", availableUnits: 7, location: "Kathmandu", dealerId: "D001", soldLast30Days: 13, category: "fast" },
  { id: "S022", model: "Amaze", variant: "V MT", color: "Platinum White", availableUnits: 4, location: "Pokhara", dealerId: "D002", soldLast30Days: 9, category: "fast" },
  { id: "S023", model: "Amaze", variant: "S MT", color: "Meteoroid Gray", availableUnits: 10, location: "Bhaktapur", dealerId: "D004", soldLast30Days: 5, category: "normal" },
  { id: "S024", model: "Amaze", variant: "E MT", color: "Lunar Silver", availableUnits: 20, location: "Birgunj", dealerId: "D008", soldLast30Days: 1, category: "slow" },
  { id: "S025", model: "City", variant: "VX CVT", color: "Aegean Blue", availableUnits: 2, location: "Dharan", dealerId: "D007", soldLast30Days: 8, category: "fast" },
  { id: "S026", model: "Civic", variant: "RS Turbo", color: "Meteoroid Gray", availableUnits: 3, location: "Biratnagar", dealerId: "D005", soldLast30Days: 6, category: "fast" },
  { id: "S027", model: "HR-V", variant: "RS CVT", color: "Platinum White", availableUnits: 15, location: "Birgunj", dealerId: "D008", soldLast30Days: 1, category: "slow" },
  { id: "S028", model: "CR-V", variant: "VTi-LX", color: "Lunar Silver", availableUnits: 1, location: "Dharan", dealerId: "D007", soldLast30Days: 7, category: "fast" },
  { id: "S029", model: "WR-V", variant: "V CVT", color: "Radiant Red", availableUnits: 6, location: "Bhaktapur", dealerId: "D004", soldLast30Days: 4, category: "normal" },
  { id: "S030", model: "Amaze", variant: "VX CVT", color: "Sonic Gray Pearl", availableUnits: 8, location: "Biratnagar", dealerId: "D005", soldLast30Days: 6, category: "fast" },
];

export const stockByModel = () => {
  const models = ["City", "Civic", "HR-V", "CR-V", "WR-V", "Amaze"];
  return models.map(model => ({
    model,
    available: stock.filter(s => s.model === model).reduce((sum, s) => sum + s.availableUnits, 0),
    sold: stock.filter(s => s.model === model).reduce((sum, s) => sum + s.soldLast30Days, 0),
  }));
};
