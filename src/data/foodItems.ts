import type { FoodItem } from '../types';

export const foodItems: FoodItem[] = [
  {
    id: 'dosa',
    name: 'Dosa',
    caloriesPerUnit: 165, // per medium piece (~100 g cooked)
    proteinPerUnit: 4.5,
    carbsPerUnit: 30,
    fatPerUnit: 3.5,
    unit: 'piece',
  },
  {
    id: 'idly',
    name: 'Idly',
    caloriesPerUnit: 80, // per medium piece (~40 g)
    proteinPerUnit: 2.5,
    carbsPerUnit: 14,
    fatPerUnit: 1.5,
    unit: 'piece',
  },
  {
    id: 'rice',
    name: 'Cooked Rice',
    caloriesPerUnit: 1.3, // per gram (was 130 per 100g cooked)
    proteinPerUnit: 0.027,
    carbsPerUnit: 0.28,
    fatPerUnit: 0.003,
    unit: 'g',
  },
  {
    id: 'tea',
    name: 'Tea (no sugar)',
    caloriesPerUnit: 0.02, // per gram (was 2 per 100g brewed), negligible
    proteinPerUnit: 0,
    carbsPerUnit: 0.002,
    fatPerUnit: 0,
    unit: 'g',
  },
  {
    id: 'coffee',
    name: 'Coffee (no sugar)',
    caloriesPerUnit: 0.03, // per gram (was 3 per 100g brewed), negligible
    proteinPerUnit: 0,
    carbsPerUnit: 0.003,
    fatPerUnit: 0,
    unit: 'g',
  },
  {
    id: 'peanuts',
    name: 'Peanuts (roasted)',
    caloriesPerUnit: 5.67, // per gram (was 567 per 100g)
    proteinPerUnit: 0.258,
    carbsPerUnit: 0.161,
    fatPerUnit: 0.492,
    unit: 'g',
  },
  {
    id: 'white-channa',
    name: 'White Channa (cooked)',
    caloriesPerUnit: 1.64, // per gram (was 164 per 100g cooked)
    proteinPerUnit: 0.09,
    carbsPerUnit: 0.274,
    fatPerUnit: 0.03,
    unit: 'g',
  },
  {
    id: 'brown-channa',
    name: 'Brown Channa (cooked)',
    caloriesPerUnit: 1.64, // per gram (was 164 per 100g cooked)
    proteinPerUnit: 0.09,
    carbsPerUnit: 0.27,
    fatPerUnit: 0.03,
    unit: 'g',
  },
  {
    id: 'chapathi',
    name: 'Chapathi',
    caloriesPerUnit: 100, // per medium piece (~40 g)
    proteinPerUnit: 3.5,
    carbsPerUnit: 20,
    fatPerUnit: 3.5,
    unit: 'piece',
  },
  {
    id: 'paneer',
    name: 'Paneer',
    caloriesPerUnit: 2.65, // per gram (was 265 per 100g)
    proteinPerUnit: 0.18,
    carbsPerUnit: 0.06,
    fatPerUnit: 0.2,
    unit: 'g',
  },
  {
    id: 'soya',
    name: 'Soya Chunks (cooked)',
    caloriesPerUnit: 3.45, // per gram (was 345 per 100g cooked)
    proteinPerUnit: 0.52,
    carbsPerUnit: 0.33,
    fatPerUnit: 0.009,
    unit: 'g',
  },
  {
    id: 'rajma',
    name: 'Rajma (cooked)',
    caloriesPerUnit: 3.37, // per gram (was 337 per 100g cooked)
    proteinPerUnit: 0.239,
    carbsPerUnit: 0.6,
    fatPerUnit: 0.008,
    unit: 'g',
  },
  {
    id: 'green-gram',
    name: 'Green Gram/Moong (cooked)',
    caloriesPerUnit: 3.47, // per gram (was 347 per 100g cooked)
    proteinPerUnit: 0.24,
    carbsPerUnit: 0.63,
    fatPerUnit: 0.012,
    unit: 'g',
  },
  {
    id: 'nakpro-soy',
    name: 'Nakpro Soy Protein (per scoop)',
    caloriesPerUnit: 120, // per scoop (~30g)
    proteinPerUnit: 27,
    carbsPerUnit: 2,
    fatPerUnit: 2,
    unit: 'piece',
  },
];


