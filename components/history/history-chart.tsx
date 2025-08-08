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
} from "recharts";

interface HistoryData {
  date: string;
  calories: number;
}

interface HistoryChartProps {
  data: HistoryData[];
  title: string;
  description: string;
}

const HistoryChart: React.FC<HistoryChartProps> = ({
  data,
  title,
  description,
}) => {
  const formattedData = data.map((item) => ({
    ...item,
    name: item.date.split("-")[2], // Just show day number for x-axis
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const date = data.find((item) => item.date.split("-")[2] === label)?.date;
      const formattedDate = date
        ? new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })
        : label;

      return (
        <div className="bg-card p-3 rounded-md border border-border shadow-md">
          <p className="font-medium">{formattedDate}</p>
          <p className="text-primary">{`Calories: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 rounded-xl bg-card border border-border/50">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={formattedData}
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

export default HistoryChart;
