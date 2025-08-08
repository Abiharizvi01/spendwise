"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Category } from "@/lib/types";
import { useContext } from "react";
import { AppContext } from "./context/app-context";


const chartConfig = {
  spent: {
    label: "Spent",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

interface SpendingChartProps {
  data: Category[];
}

export default function SpendingChart({ data }: SpendingChartProps) {
  const { transactions } = useContext(AppContext);

  const chartData = data.map(category => ({
    category: category.name,
    spent: transactions
      .filter(t => t.category === category.name)
      .reduce((sum, t) => sum + t.amount, 0)
  }));

  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          accessibilityLayer
          data={chartData}
          margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
        >
          <XAxis
            dataKey="category"
            stroke="hsl(var(--foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(var(--foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip
            cursor={{fill: 'hsl(var(--muted))'}}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar dataKey="spent" fill="var(--color-spent)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
