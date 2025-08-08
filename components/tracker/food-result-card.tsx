import React from 'react';

interface FoodDataProps {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
}

export const FoodResultCard: React.FC<{ foodData: FoodDataProps }> = ({ foodData }) => {
  const { calories, protein, carbs, fat, description } = foodData;
  
  return (
    <div className="mt-3 bg-background/60 border border-border/50 rounded-lg p-3">
      <h3 className="font-medium text-base">{description.split('.')[0]}</h3>
      
      <div className="grid grid-cols-2 gap-2 mt-2">
        <div className="bg-primary/10 p-2 rounded-lg text-center">
          <div className="text-xl font-bold text-primary">{Math.round(calories)}</div>
          <div className="text-xs text-muted-foreground">Calories</div>
        </div>
        <div className="bg-[hsl(var(--chart-3))]/10 p-2 rounded-lg text-center">
          <div className="text-xl font-bold text-[hsl(var(--chart-3))]">{Math.round(protein)}g</div>
          <div className="text-xs text-muted-foreground">Protein</div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2 mt-2">
        <div className="bg-[hsl(var(--chart-4))]/10 p-2 rounded-lg text-center">
          <div className="text-xl font-bold text-[hsl(var(--chart-4))]">{Math.round(carbs)}g</div>
          <div className="text-xs text-muted-foreground">Carbs</div>
        </div>
        <div className="bg-[hsl(var(--chart-5))]/10 p-2 rounded-lg text-center">
          <div className="text-xl font-bold text-[hsl(var(--chart-5))]">{Math.round(fat)}g</div>
          <div className="text-xs text-muted-foreground">Fat</div>
        </div>
      </div>
    </div>
  );
};