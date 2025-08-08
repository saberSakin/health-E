import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import clientPromise from '@/lib/db';
import { z } from 'zod';
import { ObjectId } from 'mongodb';

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  weightKg: z.number().min(20).max(300).optional(),
  heightCm: z.number().min(50).max(250).optional(),
  activityLevel: z.string().optional(),
  calorieGoal: z.number().min(500).max(10000).optional(),
  proteinGoal: z.number().min(10).max(500).optional(),
  carbsGoal: z.number().min(10).max(1000).optional(),
  fatGoal: z.number().min(10).max(500).optional(),
});

export async function PUT(req: NextRequest) {
  try {
    const user = await getAuthUser(req);
    
    if (!user) {
      return NextResponse.json(
        { message: 'Not authenticated' },
        { status: 401 }
      );
    }
    
    // Parse and validate request body
    const body = await req.json();
    const validationResult = updateProfileSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        { message: 'Invalid data', errors: validationResult.error.errors },
        { status: 400 }
      );
    }
    
    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db('health_e');
    const usersCollection = db.collection('users');
    
    // Update user
    const updateData = validationResult.data;
    
    await usersCollection.updateOne(
      { _id: new ObjectId(user._id) },
      { $set: updateData }
    );
    
    return NextResponse.json({ 
      message: 'Profile updated successfully',
      user: {
        ...user,
        ...updateData,
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    
    return NextResponse.json(
      { message: 'An error occurred while updating profile' },
      { status: 500 }
    );
  }
}