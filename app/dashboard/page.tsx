"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import Header from "@/components/layout/header";
import MobileNav from "@/components/layout/mobile-nav";
import DailyCalories from "@/components/dashboard/daily-calories";
import Macronutrients from "@/components/dashboard/macronutrients";
import HealthMetrics from "@/components/dashboard/health-metrics";
import WeeklyChart from "@/components/dashboard/weekly-chart";
import NutritionBreakdown from "@/components/dashboard/nutrition-breakdown";
import { User, DailySummary } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [todayStats, setTodayStats] = useState<DailySummary | null>(null);
  const [weeklyData, setWeeklyData] = useState<
    Array<{ name: string; calories: number; date: string }>
  >([]);

  // Fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("/api/auth/user");
        if (!response.ok) {
          router.push("/");
          return;
        }
        const data = await response.json();
        setUser(data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
        router.push("/");
      }
    };

    fetchUser();
  }, [router]);

  // Fetch today's stats
  useEffect(() => {
    const fetchTodayStats = async () => {
      try {
        const today = new Date().toISOString().split("T")[0];
        const response = await fetch(`/api/calorie/stats?date=${today}`);
        if (!response.ok) throw new Error("Failed to fetch stats");
        const data = await response.json();
        setTodayStats(data.stats);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchTodayStats();

    // Listen for food entry updates
    const handleFoodEntry = () => {
      fetchTodayStats();
    };

    window.addEventListener("foodEntryAdded", handleFoodEntry);
    return () => {
      window.removeEventListener("foodEntryAdded", handleFoodEntry);
    };
  }, []);

  // Fetch weekly data
  useEffect(() => {
    const fetchWeeklyData = async () => {
      try {
        const today = new Date();
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - 6);

        const params = new URLSearchParams({
          startDate: format(weekStart, "yyyy-MM-dd"),
          endDate: format(today, "yyyy-MM-dd"),
        });

        const response = await fetch(`/api/calorie/history?${params}`);
        if (!response.ok) throw new Error("Failed to fetch history");
        const data = await response.json();
        console.log('Raw API response:', data); // Debug log

        // Create an array for all 7 days of the week
        const allDays = Array.from({ length: 7 }, (_, i) => {
          const date = new Date(today);
          date.setDate(today.getDate() - (6 - i)); // Start from 6 days ago
          return {
            date: format(date, "yyyy-MM-dd"),
            name: format(date, "EEE"),
            calories: 0 // Default to 0 calories
          };
        });

        // Merge API data with our prepared days
        if (data.history && Array.isArray(data.history)) {
          data.history.forEach((day: DailySummary) => {
            const index = allDays.findIndex(d => d.date === day.date);
            if (index !== -1) {
              allDays[index].calories = day.totalCalories || 0;
            }
          });
        }

        console.log('Processed weekly data:', allDays); // Debug log
        setWeeklyData(allDays);
      } catch (error) {
        console.error("Error fetching weekly data:", error);
      }
    };

    fetchWeeklyData();
  }, []);

  if (!user || !todayStats) return null;

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Header user={user} />

      <main className="container py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Welcome back, {user.name}</h1>
          <p className="text-muted-foreground">
            Here's your nutrition summary for today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DailyCalories
            calories={todayStats.totalCalories}
            goal={user.calorieGoal || 2200}
          />

          <Macronutrients
            protein={todayStats.totalProtein}
            proteinGoal={user.proteinGoal || 120}
            carbs={todayStats.totalCarbs}
            carbsGoal={user.carbsGoal || 250}
            fat={todayStats.totalFat}
            fatGoal={user.fatGoal || 73}
          />

          <HealthMetrics
            weightKg={user.weightKg || 70}
            heightCm={user.heightCm || 170}
            onUpdate={async (weight, height) => {
              try {
                const response = await fetch("/api/settings/update", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ weightKg: weight, heightCm: height }),
                });

                if (!response.ok) throw new Error("Failed to update metrics");

                const data = await response.json();
                setUser(data.user);
              } catch (error) {
                console.error("Error updating metrics:", error);
                throw error;
              }
            }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <WeeklyChart
            data={weeklyData}
            calorieGoal={user.calorieGoal || 2200}
          />

          <NutritionBreakdown
            protein={todayStats.totalProtein}
            carbs={todayStats.totalCarbs}
            fat={todayStats.totalFat}
          />
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
