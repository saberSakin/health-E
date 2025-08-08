import { NextRequest, NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth";
import clientPromise from "@/lib/db";
import { z } from "zod";

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  try {
    // Parse and validate request body
    const body = await req.json();
    const validationResult = signupSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { message: "Invalid data", errors: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { name, email, password } = validationResult.data;

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db("health_e");
    const usersCollection = db.collection("users");

    // Check if user already exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User with this email already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Calculate default calorie and macro goals based on standard values
    const defaultCalorieGoal = 2200;
    const defaultProteinGoal = 120; // in grams
    const defaultCarbsGoal = 250; // in grams
    const defaultFatGoal = 73; // in grams

    // Create user
    const result = await usersCollection.insertOne({
      name,
      email,
      password: hashedPassword,
      calorieGoal: defaultCalorieGoal,
      proteinGoal: defaultProteinGoal,
      carbsGoal: defaultCarbsGoal,
      fatGoal: defaultFatGoal,
      createdAt: new Date(),
    });

    // Create initial user_cal document for the user
    await db.collection("user_cal").insertOne({
      userId: result.insertedId.toString(),
      entries: [],
      createdAt: new Date(),
    });

    return NextResponse.json(
      {
        message: "User created successfully",
        userId: result.insertedId.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);

    return NextResponse.json(
      { message: "An error occurred during signup" },
      { status: 500 }
    );
  }
}
