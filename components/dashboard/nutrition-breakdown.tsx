"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

interface NutritionBreakdownProps {
  protein: number;
  carbs: number;
  fat: number;
}

const NutritionBreakdown: React.FC<NutritionBreakdownProps> = ({
  protein,
  carbs,
  fat,
}) => {
  // Calculate percentages
  const total = protein + carbs + fat;
  const proteinPercentage = Math.round((protein / total) * 100) || 0;
  const carbsPercentage = Math.round((carbs / total) * 100) || 0;
  const fatPercentage = Math.round((fat / total) * 100) || 0;

  const data = [
    {
      name: `Protein ${proteinPercentage}%`,
      value: protein,
      color: "hsl(var(--chart-3))",
    },
    {
      name: `Carbs ${carbsPercentage}%`,
      value: carbs,
      color: "hsl(var(--chart-4))",
    },
    { name: `Fat ${fatPercentage}%`, value: fat, color: "hsl(var(--chart-5))" },
  ];

  // Custom legend
  const renderLegend = () => (
    <div className="flex justify-center gap-6 mt-2 text-sm">
      {data.map((entry, index) => (
        <div key={`legend-${index}`} className="flex items-center gap-2">
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: entry.color,
            }}
          />
          <span>{entry.name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-6 rounded-xl bg-card border border-border/50">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Nutrition Breakdown</h3>
        <p className="text-sm text-muted-foreground">Calories by Source</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="90%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              innerRadius={50}
              paddingAngle={5}
              dataKey="value"
              stroke="transparent"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {renderLegend()}
      </div>
    </div>
  );
};

export default NutritionBreakdown;
