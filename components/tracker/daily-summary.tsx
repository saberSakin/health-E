"use client";

import React, { useEffect, useState } from "react";

interface DailySummaryProps {
  userId: string;
}

interface SummaryData {
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  calorieGoal: number;
  proteinGoal: number;
  carbsGoal: number;
  fatGoal: number;
}

export default function DailySummary({ userId }: DailySummaryProps) {
  const [data, setData] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const response = await fetch(`/api/calorie/stats?date=${today}`);
      if (!response.ok) throw new Error("Failed to fetch summary");
      const data = await response.json();
      setData(data.stats);
    } catch (error) {
      console.error("Error fetching summary:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchSummary();
  }, []);

  // Listen for food entry updates
  useEffect(() => {
    const handleFoodEntry = () => {
      fetchSummary();
    };

    window.addEventListener("foodEntryAdded", handleFoodEntry);
    return () => {
      window.removeEventListener("foodEntryAdded", handleFoodEntry);
    };
  }, []);

  if (loading || !data) {
    return <div className="animate-pulse">Loading summary...</div>;
  }

  const formatNumber = (value: number) => Math.round(value * 10) / 10;

  return (
    <div className="bg-card p-4 rounded-xl border border-border/50">
      <h2 className="text-lg font-semibold mb-4">Today's Summary</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-background p-4 rounded-lg">
          <h3 className="text-sm text-muted-foreground">Calories</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold">
              {formatNumber(data.totalCalories)}
            </p>
            <p className="text-xs text-muted-foreground">
              of {data.calorieGoal} goal
            </p>
          </div>
          <div className="h-1.5 bg-muted rounded-full mt-2">
            <div
              className="h-full bg-primary rounded-full"
              style={{
                width: `${Math.min(
                  (data.totalCalories / data.calorieGoal) * 100,
                  100
                )}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="bg-background p-4 rounded-lg">
          <h3 className="text-sm text-muted-foreground">Protein</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold text-[hsl(var(--chart-3))]">
              {formatNumber(data.totalProtein)}g
            </p>
            <p className="text-xs text-muted-foreground">
              of {data.proteinGoal}g goal
            </p>
          </div>
          <div className="h-1.5 bg-muted rounded-full mt-2">
            <div
              className="h-full bg-[hsl(var(--chart-3))] rounded-full"
              style={{
                width: `${Math.min(
                  (data.totalProtein / data.proteinGoal) * 100,
                  100
                )}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="bg-background p-4 rounded-lg">
          <h3 className="text-sm text-muted-foreground">Carbs</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold text-[hsl(var(--chart-4))]">
              {formatNumber(data.totalCarbs)}g
            </p>
            <p className="text-xs text-muted-foreground">
              of {data.carbsGoal}g goal
            </p>
          </div>
          <div className="h-1.5 bg-muted rounded-full mt-2">
            <div
              className="h-full bg-[hsl(var(--chart-4))] rounded-full"
              style={{
                width: `${Math.min(
                  (data.totalCarbs / data.carbsGoal) * 100,
                  100
                )}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="bg-background p-4 rounded-lg">
          <h3 className="text-sm text-muted-foreground">Fats</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold text-[hsl(var(--chart-5))]">
              {formatNumber(data.totalFat)}g
            </p>
            <p className="text-xs text-muted-foreground">
              of {data.fatGoal}g goal
            </p>
          </div>
          <div className="h-1.5 bg-muted rounded-full mt-2">
            <div
              className="h-full bg-[hsl(var(--chart-5))] rounded-full"
              style={{
                width: `${Math.min(
                  (data.totalFat / data.fatGoal) * 100,
                  100
                )}%`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
