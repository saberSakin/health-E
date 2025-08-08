"use client";

import React, { useState } from "react";
import { Scale, Ruler, Activity } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface HealthMetricsProps {
  weightKg: number;
  heightCm: number;
  onUpdate: (weight: number, height: number) => Promise<void>;
}

const calculateBMI = (weightKg: number, heightCm: number) => {
  const heightM = heightCm / 100;
  return (weightKg / (heightM * heightM)).toFixed(1);
};

const getBMICategory = (bmi: number) => {
  if (bmi < 18.5) return { category: "Underweight", color: "text-blue-500" };
  if (bmi < 25) return { category: "Normal", color: "text-green-500" };
  if (bmi < 30) return { category: "Overweight", color: "text-yellow-500" };
  return { category: "Obese", color: "text-red-500" };
};

export default function HealthMetrics({
  weightKg,
  heightCm,
  onUpdate,
}: HealthMetricsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [weight, setWeight] = useState(weightKg);
  const [height, setHeight] = useState(heightCm);
  const [isUpdating, setIsUpdating] = useState(false);

  const bmi = calculateBMI(weight, height);
  const bmiStatus = getBMICategory(parseFloat(bmi));

  const handleUpdate = async () => {
    if (weight < 20 || weight > 300 || height < 50 || height > 250) {
      toast({
        title: "Invalid values",
        description:
          "Please enter valid weight (20-300 kg) and height (50-250 cm)",
        variant: "destructive",
      });
      return;
    }

    setIsUpdating(true);
    try {
      await onUpdate(weight, height);
      setIsEditing(false);
      toast({
        title: "Metrics updated",
        description: "Your health metrics have been updated successfully.",
      });
    } catch (error) {
      toast({
        title: "Update failed",
        description: "Failed to update health metrics. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Metrics</CardTitle>
        <CardDescription>Track your body measurements</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-primary/10 flex items-center gap-3">
              <Scale className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Weight</p>
                {isEditing ? (
                  <Input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="h-7 w-24 mt-1"
                  />
                ) : (
                  <p className="text-2xl font-semibold">
                    {weight} <span className="text-sm font-normal">kg</span>
                  </p>
                )}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-primary/10 flex items-center gap-3">
              <Ruler className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Height</p>
                {isEditing ? (
                  <Input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="h-7 w-24 mt-1"
                  />
                ) : (
                  <p className="text-2xl font-semibold">
                    {height} <span className="text-sm font-normal">cm</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-card border border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">BMI</p>
                <p className="text-2xl font-semibold">{bmi}</p>
                <p className={`text-sm ${bmiStatus.color}`}>
                  {bmiStatus.category}
                </p>
              </div>
            </div>
            {!isEditing ? (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                Update Metrics
              </Button>
            ) : (
              <div className="space-x-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setWeight(weightKg);
                    setHeight(heightCm);
                    setIsEditing(false);
                  }}
                  disabled={isUpdating}
                >
                  Cancel
                </Button>
                <Button onClick={handleUpdate} disabled={isUpdating}>
                  Save
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
