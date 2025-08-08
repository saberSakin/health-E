import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAuthUser } from "@/lib/auth";
import clientPromise from "@/lib/db";
import { analyzeFood } from "@/lib/gemini";

export async function POST(request: Request) {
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

    const body = await request.json();
    const { text, image } = body;

    if (!text && !image) {
      return NextResponse.json(
        { error: "No text or image provided" },
        { status: 400 }
      );
    }

    // Analyze food using AI
    const nutritionData = await analyzeFood(text || image);

    if (!nutritionData) {
      return NextResponse.json(
        { error: "Failed to analyze food" },
        { status: 500 }
      );
    }

    // Save to database
    const client = await clientPromise;
    const db = client.db("health_e");

    const today = new Date().toISOString().split("T")[0];

    const result = await db.collection("user_cal").updateOne(
      { userId: user._id.toString() },
      {
        $push: {
          entries: {
            $each: [
              {
                calories: nutritionData.calories,
                protein: nutritionData.protein,
                carbs: nutritionData.carbs,
                fat: nutritionData.fat,
                description: nutritionData.description,
                date: today,
                _id: new Date().getTime(),
              },
            ],
          },
        },
      } as any,
      { upsert: true }
    );

    return NextResponse.json({
      message: "Food analyzed successfully",
      nutritionData,
      entryId: result.upsertedId || Date.now(),
    });
  } catch (error) {
    console.error("Error analyzing food:", error);
    return NextResponse.json(
      { error: "Failed to analyze food" },
      { status: 500 }
    );
  }
}
