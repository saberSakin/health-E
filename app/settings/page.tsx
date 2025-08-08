"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { UserRound, BarChart, BellRing, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Header from "@/components/layout/header";
import MobileNav from "@/components/layout/mobile-nav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }).optional(),
  weightKg: z.coerce
    .number()
    .min(20, { message: "Weight must be at least 20 kg" })
    .max(300, { message: "Weight must be at most 300 kg" })
    .optional(),
  heightCm: z.coerce
    .number()
    .min(50, { message: "Height must be at least 50 cm" })
    .max(250, { message: "Height must be at most 250 cm" })
    .optional(),
  activityLevel: z.string().optional(),
  calorieGoal: z.coerce
    .number()
    .min(500, { message: "Calorie goal must be at least 500" })
    .max(10000, { message: "Calorie goal must be at most 10000" })
    .optional(),
  proteinGoal: z.coerce
    .number()
    .min(10, { message: "Protein goal must be at least 10g" })
    .max(500, { message: "Protein goal must be at most 500g" })
    .optional(),
  carbsGoal: z.coerce
    .number()
    .min(10, { message: "Carbs goal must be at least 10g" })
    .max(1000, { message: "Carbs goal must be at most 1000g" })
    .optional(),
  fatGoal: z.coerce
    .number()
    .min(10, { message: "Fat goal must be at least 10g" })
    .max(500, { message: "Fat goal must be at most 500g" })
    .optional(),
});

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState("profile");
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      weightKg: undefined,
      heightCm: undefined,
      activityLevel: "sedentary",
      calorieGoal: 2200,
      proteinGoal: 120,
      carbsGoal: 250,
      fatGoal: 73,
    },
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("/api/auth/user");

        if (!response.ok) {
          throw new Error("Not authenticated");
        }

        const data = await response.json();
        setUser(data.user);

        // Set form values
        form.reset({
          name: data.user.name || "",
          email: data.user.email || "",
          weightKg: data.user.weightKg,
          heightCm: data.user.heightCm,
          activityLevel: data.user.activityLevel || "sedentary",
          calorieGoal: data.user.calorieGoal || 2200,
          proteinGoal: data.user.proteinGoal || 120,
          carbsGoal: data.user.carbsGoal || 250,
          fatGoal: data.user.fatGoal || 73,
        });
      } catch (error) {
        console.error("Error fetching user:", error);
        router.push("/");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await fetch("/api/settings/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to update profile");
      }

      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });

      // Update user state
      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      console.error("Error updating profile:", error);

      toast({
        title: "Update failed",
        description:
          error instanceof Error
            ? error.message
            : "An error occurred while updating your profile",
        variant: "destructive",
      });
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const getInitials = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Header user={user} />

      <main className="container py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
              <div className="p-4">
                <Tabs
                  defaultValue={selectedTab}
                  orientation="vertical"
                  onValueChange={setSelectedTab}
                  className="w-full"
                >
                  <TabsList className="flex flex-col h-auto w-full bg-transparent space-y-1">
                    <TabsTrigger
                      value="profile"
                      className="justify-start w-full text-left px-3"
                    >
                      <UserRound className="mr-2 h-4 w-4" />
                      Profile
                    </TabsTrigger>
                    <TabsTrigger
                      value="nutrition"
                      className="justify-start w-full text-left px-3"
                    >
                      <BarChart className="mr-2 h-4 w-4" />
                      Nutrition Goals
                    </TabsTrigger>
                    <TabsTrigger
                      value="notifications"
                      className="justify-start w-full text-left px-3"
                    >
                      <BellRing className="mr-2 h-4 w-4" />
                      Notifications
                    </TabsTrigger>
                    <TabsTrigger
                      value="account"
                      className="justify-start w-full text-left px-3"
                    >
                      <UserRound className="mr-2 h-4 w-4" />
                      Account
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="p-4 border-t border-border">
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="md:col-span-3">
            <div className="bg-card rounded-xl border border-border/50 p-6">
              {selectedTab === "profile" && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">
                    Profile Information
                  </h2>

                  <div className="flex items-center gap-4 mb-8">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="text-lg bg-primary/20 text-primary-foreground">
                        {user?.name ? getInitials(user.name) : "U"}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <h3 className="text-lg font-semibold">{user?.name}</h3>
                      <p className="text-muted-foreground">{user?.email}</p>
                      <button className="text-primary text-sm hover:underline mt-1">
                        Edit Profile
                      </button>
                    </div>
                  </div>

                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-6"
                    >
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="your.email@example.com"
                                {...field}
                                disabled
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="weightKg"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Weight (kg)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter your weight"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="heightCm"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Height (cm)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter your height"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="activityLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Activity Level</FormLabel>
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select your activity level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="sedentary">
                                  Sedentary (little or no exercise)
                                </SelectItem>
                                <SelectItem value="lightly_active">
                                  Lightly active (light exercise 1-3 days/week)
                                </SelectItem>
                                <SelectItem value="moderately_active">
                                  Moderately active (moderate exercise 3-5
                                  days/week)
                                </SelectItem>
                                <SelectItem value="very_active">
                                  Very active (hard exercise 6-7 days/week)
                                </SelectItem>
                                <SelectItem value="extra_active">
                                  Extra active (very hard exercise & physical
                                  job)
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit">Save Changes</Button>
                    </form>
                  </Form>
                </div>
              )}

              {selectedTab === "nutrition" && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">
                    Nutrition Goals
                  </h2>

                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-6"
                    >
                      <FormField
                        control={form.control}
                        name="calorieGoal"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Daily Calorie Goal</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="proteinGoal"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Protein Goal (g)</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="carbsGoal"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Carbs Goal (g)</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="fatGoal"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Fat Goal (g)</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit">Save Goals</Button>
                    </form>
                  </Form>
                </div>
              )}

              {selectedTab === "notifications" && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">
                    Notification Preferences
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Coming soon! Manage your notification preferences here.
                  </p>
                </div>
              )}

              {selectedTab === "account" && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">
                    Account Settings
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Manage your account settings and preferences.
                  </p>

                  <div className="space-y-6">
                    <div className="p-4 border border-border rounded-lg">
                      <h3 className="font-medium mb-2">Account Security</h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        Manage your account security settings
                      </p>
                      <Button variant="outline">Change Password</Button>
                    </div>

                    <div className="p-4 border border-destructive/50 rounded-lg bg-destructive/5">
                      <h3 className="font-medium text-destructive mb-2">
                        Danger Zone
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        Permanently delete your account and all data
                      </p>
                      <Button variant="destructive">Delete Account</Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
