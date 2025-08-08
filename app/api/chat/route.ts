import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import clientPromise from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthUser(req);

    if (!user) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      );
    }

    const today = new Date().toISOString().split("T")[0];

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db("health_e");

    // Get user's chat messages for today
    const chatData = await db
      .collection("chat_messages")
      .find({
        userId: user._id.toString(),
        date: today,
      })
      .sort({ timestamp: 1 })
      .toArray();

    return NextResponse.json({ messages: chatData });
  } catch (error) {
    console.error("Get chat messages error:", error);
    return NextResponse.json(
      { message: "An error occurred while fetching chat messages" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthUser(req);

    if (!user) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const today = new Date().toISOString().split("T")[0];

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db("health_e");

    // Insert the message
    const messageData = {
      ...body,
      userId: user._id.toString(),
      date: today,
      timestamp: new Date(),
    };

    await db.collection("chat_messages").insertOne(messageData);

    return NextResponse.json({ message: "Message saved successfully" });
  } catch (error) {
    console.error("Save chat message error:", error);
    return NextResponse.json(
      { message: "An error occurred while saving the message" },
      { status: 500 }
    );
  }
}
