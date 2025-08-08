import React from 'react';
import { Progress } from "@/components/ui/progress";
import { BarChart } from 'lucide-react';

interface DailyCaloriesProps {
  calories: number;
  goal: number;
}

const DailyCalories: React.FC<DailyCaloriesProps> = ({ calories, goal }) => {
  const percentage = Math.min(Math.round((calories / goal) * 100), 100);
  const percentageLabel = `${percentage}% of goal`;
  
  return (
    <div className="p-6 rounded-xl bg-card border border-border/50">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold">Daily Calories</h3>
          <p className="text-sm text-muted-foreground">Today's Intake</p>
        </div>
        <BarChart className="h-6 w-6 text-primary" />
      </div>
      
      <div className="space-y-4">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold">{calories}</span>
          <span className="text-xl text-muted-foreground">/ {goal}</span>
        </div>
        
        <Progress value={percentage} className="h-2" />
        
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          {percentage <= 84 && (
            <span className="text-sm text-primary font-medium">
              {percentageLabel}
            </span>
          )}
          <span>{goal > 0 ? goal * 1.5 : 3000}</span>
        </div>
        
        {percentage > 84 && (
          <div className="text-sm text-primary font-medium text-right">
            {percentageLabel}
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyCalories;