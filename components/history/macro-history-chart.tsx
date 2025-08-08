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
  Legend,
} from "recharts";

interface MacroData {
  date: string;
  protein: number;
  carbs: number;
  fat: number;
}

interface MacroHistoryChartProps {
  data: MacroData[];
  title: string;
  description: string;
}

const MacroHistoryChart: React.FC<MacroHistoryChartProps> = ({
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
          {payload.map((entry: any, index: number) => (
            <p key={`tooltip-${index}`} style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}g`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Custom simple legend
  const renderLegend = () => (
    <div className="flex justify-center gap-6 pt-2 text-sm border-t border-border/50">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-3))]" />
        <span>Protein</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-4))]" />
        <span>Carbs</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-[hsl(var(--chart-5))]" />
        <span>Fat</span>
      </div>
    </div>
  );

  return (
    <div className="p-6 rounded-xl bg-card border border-border/50">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="90%">
          <BarChart
            data={formattedData}
            margin={{ top: 5, right: 5, left: -25, bottom: 5 }}
            barSize={16} // Added barSize for thinner bars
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
              dataKey="protein"
              fill="hsl(var(--chart-3))"
              radius={[4, 4, 0, 0]}
              onMouseEnter={(data, index) => {
                document
                  .querySelectorAll(
                    '.recharts-bar-rectangle[data-type="protein"]'
                  )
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
                  .querySelectorAll(
                    '.recharts-bar-rectangle[data-type="protein"]'
                  )
                  .forEach((rect) => {
                    if (rect instanceof HTMLElement) {
                      rect.style.filter = "none";
                    }
                  });
              }}
            />
            <Bar
              dataKey="carbs"
              fill="hsl(var(--chart-4))"
              radius={[4, 4, 0, 0]}
              onMouseEnter={(data, index) => {
                document
                  .querySelectorAll(
                    '.recharts-bar-rectangle[data-type="carbs"]'
                  )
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
                  .querySelectorAll(
                    '.recharts-bar-rectangle[data-type="carbs"]'
                  )
                  .forEach((rect) => {
                    if (rect instanceof HTMLElement) {
                      rect.style.filter = "none";
                    }
                  });
              }}
            />
            <Bar
              dataKey="fat"
              fill="hsl(var(--chart-5))"
              radius={[4, 4, 0, 0]}
              onMouseEnter={(data, index) => {
                document
                  .querySelectorAll('.recharts-bar-rectangle[data-type="fat"]')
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
                  .querySelectorAll('.recharts-bar-rectangle[data-type="fat"]')
                  .forEach((rect) => {
                    if (rect instanceof HTMLElement) {
                      rect.style.filter = "none";
                    }
                  });
              }}
            />
          </BarChart>
        </ResponsiveContainer>
        {renderLegend()}
      </div>
    </div>
  );
};

export default MacroHistoryChart;
