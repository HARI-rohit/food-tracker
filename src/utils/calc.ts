import type { DayStats, EntryWithFood, FoodEntry, FoodItem } from '../types';

export function attachFood(entries: FoodEntry[], foods: FoodItem[]): EntryWithFood[] {
  const map = new Map(foods.map((f) => [f.id, f]));
  return entries
    .map((e) => {
      const food = map.get(e.foodId);
      if (!food) return null;
      return { ...e, food } as EntryWithFood;
    })
    .filter((e): e is EntryWithFood => e !== null);
}

export function calculateEntryTotals(entry: EntryWithFood) {
  const q = entry.quantity;
  return {
    calories: entry.food.caloriesPerUnit * q,
    protein: entry.food.proteinPerUnit * q,
    carbs: entry.food.carbsPerUnit * q,
    fat: entry.food.fatPerUnit * q,
  };
}

export function calculateDayStats(entries: EntryWithFood[], date: string): DayStats {
  const forDay = entries.filter((e) => e.date === date);
  return forDay.reduce<DayStats>(
    (acc, entry) => {
      const t = calculateEntryTotals(entry);
      acc.totalCalories += t.calories;
      acc.totalProtein += t.protein;
      acc.totalCarbs += t.carbs;
      acc.totalFat += t.fat;
      return acc;
    },
    {
      date,
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
    },
  );
}




