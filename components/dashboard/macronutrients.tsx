import React from 'react';
import { Progress } from "@/components/ui/progress";
import { PieChart } from 'lucide-react';

interface MacronutrientsProps {
  protein: number;
  proteinGoal: number;
  carbs: number;
  carbsGoal: number;
  fat: number;
  fatGoal: number;
}

const Macronutrients: React.FC<MacronutrientsProps> = ({
  protein,
  proteinGoal,
  carbs,
  carbsGoal,
  fat,
  fatGoal
}) => {
  const proteinPercentage = Math.min(Math.round((protein / proteinGoal) * 100), 100);
  const carbsPercentage = Math.min(Math.round((carbs / carbsGoal) * 100), 100);
  const fatPercentage = Math.min(Math.round((fat / fatGoal) * 100), 100);
  
  return (
    <div className="p-6 rounded-xl bg-card border border-border/50">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold">Macronutrients</h3>
          <p className="text-sm text-muted-foreground">Daily Breakdown</p>
        </div>
        <PieChart className="h-6 w-6 text-primary" />
      </div>
      
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Protein</span>
            <span>{protein}g / {proteinGoal}g</span>
          </div>
          <Progress value={proteinPercentage} className="h-2 bg-secondary" indicatorColor="bg-[hsl(var(--chart-3))]" />
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Carbs</span>
            <span>{carbs}g / {carbsGoal}g</span>
          </div>
          <Progress value={carbsPercentage} className="h-2 bg-secondary" indicatorColor="bg-[hsl(var(--chart-4))]" />
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Fat</span>
            <span>{fat}g / {fatGoal}g</span>
          </div>
          <Progress value={fatPercentage} className="h-2 bg-secondary" indicatorColor="bg-[hsl(var(--chart-5))]" />
        </div>
      </div>
    </div>
  );
};

export default Macronutrients;