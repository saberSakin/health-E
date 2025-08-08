import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAuthUser } from "@/lib/auth";
import clientPromise from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const user = await getAuthUser();
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    if (!startDate || !endDate) {
      return NextResponse.json(
        { error: "Start and end dates are required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("health_e");

    const userCalData = await db
      .collection("user_cal")
      .findOne({ userId: user._id.toString() });

    // Filter entries by date range
    const rangeEntries =
      userCalData?.entries?.filter(
        (entry: any) => entry.date >= startDate && entry.date <= endDate
      ) || [];

    // Group by date
    const entriesByDate: Record<string, any[]> = {};

    rangeEntries.forEach((entry: any) => {
      if (!entriesByDate[entry.date]) {
        entriesByDate[entry.date] = [];
      }
      entriesByDate[entry.date].push(entry);
    });

    // Calculate daily summaries
    const historyData = Object.keys(entriesByDate).map((date) => {
      const entries = entriesByDate[date];

      // Calculate totals
      const calories = entries.reduce(
        (sum: number, entry: any) => sum + entry.calories,
        0
      );
      const protein = entries.reduce(
        (sum: number, entry: any) => sum + entry.protein,
        0
      );
      const carbs = entries.reduce(
        (sum: number, entry: any) => sum + entry.carbs,
        0
      );
      const fat = entries.reduce(
        (sum: number, entry: any) => sum + entry.fat,
        0
      );

      return {
        date,
        calories,
        protein,
        carbs,
        fat,
      };
    });

    // Sort by date
    historyData.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return NextResponse.json(historyData);
  } catch (error) {
    console.error("Error in history API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
