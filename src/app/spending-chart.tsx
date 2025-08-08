"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Category } from "@/lib/types";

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
  const chartData = data.map(category => ({
    category: category.name,
    spent: category.spent
  }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={350}>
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
          <Bar dataKey="spent" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
