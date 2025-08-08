"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface DailyData {
  name: string;
  calories: number;
  date: string;
}

interface WeeklyChartProps {
  data: DailyData[];
  calorieGoal: number;
}

const WeeklyChart: React.FC<WeeklyChartProps> = ({ data, calorieGoal }) => {
  console.log("WeeklyChart rendering with data:", data); // Debug log

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const currentItem = data.find((item) => item.name === label);
      const date = currentItem?.date;
      const formattedDate = date
        ? new Date(date).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })
        : label;

      return (
        <div className="bg-card p-3 rounded-md border border-border shadow-md">
          <p className="font-medium">{formattedDate}</p>
          <p className="text-primary">{`Calories: ${payload[0].value}`}</p>
          <p className="text-muted-foreground text-xs">{`Goal: ${calorieGoal}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 rounded-xl bg-card border border-border/50">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Weekly Overview</h3>
        <p className="text-sm text-muted-foreground">Calories vs Goal</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 5, left: -35, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(255,255,255,0.1)"
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
              tickFormatter={(value) => (value === 0 ? "0" : value)}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "transparent" }}
            />
            <ReferenceLine
              y={calorieGoal}
              stroke="hsl(var(--primary))"
              strokeDasharray="3 3"
              strokeOpacity={0.5}
            />
            <Bar
              dataKey="calories"
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
              barSize={24}
              onMouseEnter={(data, index) => {
                document
                  .querySelectorAll(".recharts-bar-rectangle")
                  .forEach((rect) => {
                    if (
                      rect instanceof HTMLElement &&
                      rect.getAttribute("data-index") === index.toString()
                    ) {
                      rect.style.filter = "brightness(0.8)";
                    }
                  });
              }}
              onMouseLeave={() => {
                document
                  .querySelectorAll(".recharts-bar-rectangle")
                  .forEach((rect) => {
                    if (rect instanceof HTMLElement) {
                      rect.style.filter = "none";
                    }
                  });
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyChart;
