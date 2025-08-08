import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { format, subDays } from "date-fns";
import { getAuthUser } from "@/lib/auth";
import clientPromise from "@/lib/db";
import Header from "@/components/layout/header";
import MobileNav from "@/components/layout/mobile-nav";
import HistoryClientPage from "./components/history-client-page";

export default async function HistoryPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  // Redirect to home if not authenticated
  if (!token) {
    redirect("/");
  }

  const user = await getAuthUser();

  if (!user) {
    redirect("/");
  }

  // Get date range (last 7 days by default)
  const today = new Date();
  const endDate = format(today, "yyyy-MM-dd");
  const startDate = format(subDays(today, 6), "yyyy-MM-dd");

  // Get user's food entries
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
    const fat = entries.reduce((sum: number, entry: any) => sum + entry.fat, 0);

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

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Header user={user} />

      <main className="container py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Nutrition History</h1>
          <p className="text-muted-foreground">Track your progress over time</p>
        </div>

        <HistoryClientPage
          initialData={historyData}
          initialStartDate={startDate}
          initialEndDate={endDate}
        />
      </main>

      <MobileNav />
    </div>
  );
}
