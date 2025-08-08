export interface User {
  _id: string;
  name: string;
  email: string;
  weightKg?: number;
  heightCm?: number;
  activityLevel?: string;
  calorieGoal?: number;
  proteinGoal?: number;
  carbsGoal?: number;
  fatGoal?: number;
}

export interface FoodEntry {
  _id: string;
  userId: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  imageUrl?: string;
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  userId: string;
  date: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  foodData?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    description: string;
  };
}

export interface CalorieGoal {
  userId: string;
  calorieGoal: number;
  proteinGoal: number;
  carbsGoal: number;
  fatGoal: number;
}

export interface DailySummary {
  date: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  meals: {
    breakfast: FoodEntry[];
    lunch: FoodEntry[];
    dinner: FoodEntry[];
    snack: FoodEntry[];
  };
}