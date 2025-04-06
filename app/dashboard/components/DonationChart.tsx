"use client";

import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Trophy, TrendingUp } from "lucide-react";
import donationTrends from "@/data/donationTrends.json";
import { useState, useMemo } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

type TimeView = "month" | "quarter" | "year";

export function DonationChart() {
  const [timeView, setTimeView] = useState<TimeView>("quarter");
  const chartId = "donation-trends-chart";
  const tableSummaryId = "donation-trends-table-summary";

  const filteredData = donationTrends.filter((item) => {
    return true;
  });

  // Calculate insight message - comparing Q2 2025 with Q1 2025
  const insight = useMemo(() => {
    const currentQuarter = donationTrends[5]; // Q2 2025
    const previousQuarter = donationTrends[4]; // Q1 2025

    if (currentQuarter.actual && previousQuarter.actual) {
      const percentIncrease = Math.round(
        ((currentQuarter.actual - previousQuarter.actual) /
          previousQuarter.actual) *
          100
      );

      return {
        percentage: percentIncrease,
        message: `You donated ${percentIncrease}% more meals in Q2 than Q1. ${currentQuarter.campaignNotes}.`,
        positive: percentIncrease > 0,
      };
    }

    return {
      percentage: 0,
      message: "Track your donation progress quarter by quarter.",
      positive: true,
    };
  }, []);

  // Process data for the chart
  const chartData = useMemo(() => {
    return donationTrends.map((quarter) => {
      const isCurrentDate = new Date() < new Date("2025-07-01"); // Before Q3 2025
      const isFutureQuarter =
        quarter.quarter === "Q3 25" || quarter.quarter === "Q4 25";

      return {
        ...quarter,
        // Use projection for future quarters, actual for past quarters
        displayedValue: isFutureQuarter ? quarter.projection : quarter.actual,
        // Style future quarters differently
        isFuture: isFutureQuarter,
      };
    });
  }, []);

  const currentData = chartData.slice(0, 6); // Only show the first five quarters
  const projectedData = chartData.slice(6); // Show the last two quarters as projections

  const chartConfig: ChartConfig = {
    actual: {
      color: "#93c5fd",
      label: "Actual",
    },
    goal: {
      color: "#93c5fd",
      label: "Goal",
    },
    projection: {
      color: "#93c5fd",
      label: "Projection",
    },
  };

  interface TooltipPayloadItem {
    name: string;
    value: number;
    fill?: string;
    color?: string;
    // Add other properties that might be in the payload as needed
  }

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active: any;
    payload: TooltipPayloadItem[] | undefined;
    label: any;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-200 rounded-md p-3 min-w-[8rem]">
          <p className="text-sm font-semibold mb-2">{label}</p>
          {payload.map((item, index) => {
            const indicatorColor = item.fill || item.color;
            return (
              <div key={index} className="flex items-center gap-2 mb-0.5">
                <div
                  className="h-2.5 w-2.5 bg-(--color-bg)"
                  style={
                    {
                      "--color-bg": indicatorColor,
                    } as React.CSSProperties
                  }
                />
                <div className="flex flex-1 justify-between leading-none items-end">
                  <div className="grid gap-1.5">
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <div className="font-mono font-medium tabular-nums">
                    {item.value.toLocaleString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <Card
      className="p-4"
      role="figure"
      aria-labelledby={`${chartId}-title`}
      aria-describedby={tableSummaryId}
    >
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-xl font-semibold">Meals donated over time</h2>
        <ToggleGroup
          type="single"
          value={timeView}
          onValueChange={(value) => value && setTimeView(value as TimeView)}
          role="toolbar"
          aria-label="Chart time range options"
        >
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
          <ToggleGroupItem value="quarter">QTR</ToggleGroupItem>
          <ToggleGroupItem value="year">Year</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex items-center gap-2 mb-4">
        {insight.positive ? (
          <Trophy className="w-5 h-5" aria-hidden="true" />
        ) : (
          <TrendingUp className="w-5 h-5" aria-hidden="true" />
        )}
        <p className="text-sm text-brand-black">{insight.message}</p>
      </div>

      {/* Visually hidden table summary for screen readers */}
      <div id={tableSummaryId} className="sr-only">
        <h3>Donation trends summary</h3>
        <p>
          This chart shows donation trends over time, comparing actual donations
          to goals and projections.
        </p>
        <table>
          <caption>Donation data for quarter view</caption>
          <thead>
            <tr>
              <th>Period</th>
              <th>Actual</th>
              <th>Goal</th>
              <th>Projection</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.quarter}>
                <td>{`Q${item.quarter}`}</td>
                <td>{item.actual}</td>
                <td>{item.goal}</td>
                <td>{item.projection}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ChartContainer
        config={chartConfig}
        className="min-h-[200px] w-full h-[320px]"
      >
        <ComposedChart
          data={chartData}
          margin={{
            top: 10,
            right: 10,
            left: 10,
            bottom: 20,
          }}
          aria-hidden="true"
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
          <YAxis
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${value}`}
            width={40}
          />
          <Tooltip
            content={
              <CustomTooltip
                active={undefined}
                payload={undefined}
                label={undefined}
              />
            }
          />

          <Legend />
          <Bar
            dataKey="actual"
            name="Actual"
            fill="#93c5fd" // light blue
            radius={[4, 4, 0, 0]}
            hide={timeView !== "quarter"}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.isFuture ? "#d1d1d1" : "#93c5fd"}
              />
            ))}
          </Bar>

          <Line
            dataKey="goal"
            name="Goal"
            type="monotone"
            stroke="#006AFF" // brand blue
            strokeWidth={2}
            dot={{ stroke: "#006AFF", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
            aria-hidden="true"
          />
          {/*<Line
            dataKey="goal"
            name="Goal"
            data={projectedData}
            type="monotone"
            stroke="#6d6d6d"
            strokeDasharray="4 4"
            strokeWidth={2}
            dot={{ stroke: "#6d6d6d", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
            isAnimationActive={false}
          />*/}
        </ComposedChart>
      </ChartContainer>
    </Card>
  );
}
