import React from 'react';
import { PlusCircle, Coffee, UtensilsCrossed, Cookie } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FoodEntry } from '@/lib/types';

interface MealsOverviewProps {
  breakfast: FoodEntry[];
  lunch: FoodEntry[];
  dinner: FoodEntry[];
  snack: FoodEntry[];
}

const MealsOverview: React.FC<MealsOverviewProps> = ({
  breakfast,
  lunch,
  dinner,
  snack
}) => {
  // Calculate totals for each meal type
  const calculateTotal = (meals: FoodEntry[]) => {
    return meals.reduce((acc, meal) => acc + meal.calories, 0);
  };
  
  const breakfastCalories = calculateTotal(breakfast);
  const lunchCalories = calculateTotal(lunch);
  const dinnerCalories = calculateTotal(dinner);
  const snackCalories = calculateTotal(snack);
  
  const renderMealItem = (type: string, icon: React.ReactNode, time: string, calories: number) => (
    <Link href="/tracker" key={type}>
      <div className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors">
        <div className="flex items-center gap-3">
          {icon}
          <div>
            <h4 className="font-medium">{type}</h4>
            <p className="text-sm text-muted-foreground">{time}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>{calories} kcal</span>
          <Button size="sm" variant="outline" className="gap-1">
            <PlusCircle className="h-4 w-4" />
            <span>Add Meal</span>
          </Button>
        </div>
      </div>
    </Link>
  );
  
  return (
    <div className="p-6 rounded-xl bg-card border border-border/50">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold">Today's Meals</h3>
          <p className="text-sm text-muted-foreground">Track your meals throughout the day</p>
        </div>
      </div>
      
      <div className="space-y-2">
        {renderMealItem('Breakfast', <Coffee className="h-5 w-5 text-primary" />, '7:30 AM', breakfastCalories)}
        {renderMealItem('Lunch', <UtensilsCrossed className="h-5 w-5 text-primary" />, '12:15 PM', lunchCalories)}
        {renderMealItem('Snack', <Cookie className="h-5 w-5 text-primary" />, '3:30 PM', snackCalories)}
        {renderMealItem('Dinner', <UtensilsCrossed className="h-5 w-5 text-primary" />, '7:00 PM', dinnerCalories)}
      </div>
    </div>
  );
};

export default MealsOverview;