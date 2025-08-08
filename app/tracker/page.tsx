import React from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth";
import Header from "@/components/layout/header";
import MobileNav from "@/components/layout/mobile-nav";
import ChatInterface from "@/components/tracker/chat-interface";
import DailySummary from "@/components/tracker/daily-summary";

export default async function TrackerPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/");
  }

  const user = await getAuthUser();

  if (!user) {
    redirect("/");
  }

  return (
    <div className="min-h-screen flex flex-col bg-background pb-16 md:pb-0">
      <Header user={user} />

      <main className="flex-1 container py-6 flex flex-col">
        <h1 className="text-3xl font-bold mb-6">Food Tracker</h1>

        <div className="mb-6">
          <DailySummary userId={user._id} />
        </div>

        <div className="flex-1 bg-card rounded-xl border border-border/50 overflow-hidden">
          <ChatInterface />
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
