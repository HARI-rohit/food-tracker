export type Unit = 'g' | 'piece';

export interface FoodItem {
  id: string;
  name: string;
  caloriesPerUnit: number;
  proteinPerUnit: number;
  carbsPerUnit: number;
  fatPerUnit: number;
  unit: Unit;
}

export interface FoodEntry {
  id: string;
  foodId: string;
  quantity: number;
  date: string;
}

export interface EntryWithFood extends FoodEntry {
  food: FoodItem;
}

export interface DayStats {
  date: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}


