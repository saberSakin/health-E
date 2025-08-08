import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import clientPromise from "@/lib/db";
import { DailySummary } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthUser(req);

    if (!user) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      );
    }

    // Get query parameters
    const { searchParams } = new URL(req.url);
    const date =
      searchParams.get("date") || new Date().toISOString().split("T")[0];

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db("health_e");

    // Get user's food entries
    const userCalData = await db
      .collection("user_cal")
      .findOne({ userId: user._id.toString() });

    // Get user's goals
    const userGoals = {
      calorieGoal: user.calorieGoal || 2200,
      proteinGoal: user.proteinGoal || 120,
      carbsGoal: user.carbsGoal || 250,
      fatGoal: user.fatGoal || 73,
    };

    // If no entries exist yet, return empty stats with goals
    if (!userCalData) {
      const emptyStats: DailySummary = {
        date,
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        ...userGoals,
        meals: {
          breakfast: [],
          lunch: [],
          dinner: [],
          snack: [],
        },
      };

      return NextResponse.json({ stats: emptyStats });
    }

    // Filter entries for the specified date
    const entries = userCalData.entries.filter(
      (entry: any) => entry.date === date
    );

    // Group by meal type
    const meals = {
      breakfast: entries.filter((e: any) => e.mealType === "breakfast"),
      lunch: entries.filter((e: any) => e.mealType === "lunch"),
      dinner: entries.filter((e: any) => e.mealType === "dinner"),
      snack: entries.filter((e: any) => e.mealType === "snack"),
    };

    // Calculate totals
    const stats: DailySummary = {
      date,
      totalCalories: entries.reduce(
        (sum: number, entry: any) => sum + entry.calories,
        0
      ),
      totalProtein: entries.reduce(
        (sum: number, entry: any) => sum + entry.protein,
        0
      ),
      totalCarbs: entries.reduce(
        (sum: number, entry: any) => sum + entry.carbs,
        0
      ),
      totalFat: entries.reduce((sum: number, entry: any) => sum + entry.fat, 0),
      ...userGoals,
      meals,
    };

    return NextResponse.json({ stats });
  } catch (error) {
    console.error("Get stats error:", error);

    return NextResponse.json(
      { message: "An error occurred while fetching statistics" },
      { status: 500 }
    );
  }
}
