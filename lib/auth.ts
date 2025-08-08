import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "./db";

const JWT_SECRET = process.env.JWT_SECRET || "healtheappsecretkey2025";

export interface User {
  _id: string;
  name: string;
  email: string;
  weightKg?: number;
  heightCm?: number;
  activityLevel?: string;
  calorieGoal?: number;
  proteinGoal?: number;
  carbsGoal?: number;
  fatGoal?: number;
}

export async function signToken(user: Partial<User>): Promise<string> {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export async function verifyToken(token: string): Promise<any> {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error("Invalid token");
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export async function getAuthUser(req?: NextRequest): Promise<User | null> {
  try {
    // Get token from cookies or from the request
    const cookieStore = cookies();
    const token = req
      ? req.cookies.get("token")?.value
      : cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    const decoded = await verifyToken(token);

    const client = await clientPromise;
    const db = client.db("health_e");
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({
      _id: new ObjectId(decoded._id),
    });

    if (!user) {
      return null;
    }

    return {
      ...user,
      _id: user._id.toString(),
    } as User;
  } catch (error) {
    console.error("Auth error:", error);
    return null;
  }
}

export function setAuthCookie(res: NextResponse, token: string): void {
  res.cookies.set({
    name: "token",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

export function clearAuthCookie(res: NextResponse): void {
  res.cookies.set({
    name: "token",
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 0,
    path: "/",
  });
}
