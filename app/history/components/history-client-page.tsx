"use client";

import React, { useState } from "react";
import { format, subDays, subMonths, subYears } from "date-fns";
import HistoryChart from "@/components/history/history-chart";
import MacroHistoryChart from "@/components/history/macro-history-chart";

type DateFilter = "week" | "month" | "year";

export default function HistoryClientPage({
  initialData,
  initialStartDate,
  initialEndDate,
}: {
  initialData: any[];
  initialStartDate: string;
  initialEndDate: string;
}) {
  const [filter, setFilter] = useState<DateFilter>("week");
  const [startDate, setStartDate] = useState<Date>(() => {
    const today = new Date();
    return subDays(today, 6);
  });
  const [endDate, setEndDate] = useState<Date>(() => new Date());
  const [historyData, setHistoryData] = useState(initialData);

  const fetchDataForRange = async (start: string, end: string) => {
    const res = await fetch(
      `/api/calorie/history?startDate=${start}&endDate=${end}`
    );
    if (!res.ok) return;
    const data = await res.json();
    setHistoryData(data);
  };

  const handleFilterChange = async (newFilter: DateFilter) => {
    if (newFilter === filter) return;

    let newStartDate: Date;
    const newEndDate = new Date();

    switch (newFilter) {
      case "week":
        newStartDate = subDays(newEndDate, 6);
        break;
      case "month":
        newStartDate = subMonths(newEndDate, 1);
        break;
      case "year":
        newStartDate = subYears(newEndDate, 1);
        break;
      default:
        return;
    }

    setFilter(newFilter);
    setStartDate(newStartDate);
    setEndDate(newEndDate);

    await fetchDataForRange(
      format(newStartDate, "yyyy-MM-dd"),
      format(newEndDate, "yyyy-MM-dd")
    );
  };

  return (
    <div>
      <div className="mb-6 flex justify-end gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => handleFilterChange("week")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === "week"
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-secondary/50 hover:bg-secondary/80"
            }`}
          >
            Week
          </button>
          <button
            onClick={() => handleFilterChange("month")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === "month"
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-secondary/50 hover:bg-secondary/80"
            }`}
          >
            Month
          </button>
          <button
            onClick={() => handleFilterChange("year")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === "year"
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-secondary/50 hover:bg-secondary/80"
            }`}
          >
            Year
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <HistoryChart
          data={historyData}
          title={`Calorie Intake This ${
            filter.charAt(0).toUpperCase() + filter.slice(1)
          }`}
          description="Your daily calorie consumption"
        />

        <MacroHistoryChart
          data={historyData}
          title="Macronutrients Breakdown"
          description="Daily protein, carbs, and fat intake"
        />
      </div>
    </div>
  );
}
