"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartConfig
} from "@/components/ui/chart"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { spendingAnalyticsData } from "@/lib/mock-data"

const chartConfig: ChartConfig = {
  spending: {
    label: "Spending",
    color: "hsl(var(--primary))",
  },
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Spending Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Spending Over Time</CardTitle>
          <CardDescription>
            Visualize your spending patterns across different timeframes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="monthly" className="w-full">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="yearly">Yearly</TabsTrigger>
            </TabsList>
            <TabsContent value="weekly">
              <div className="h-[400px] w-full pt-8">
                <ChartContainer config={chartConfig}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart accessibilityLayer data={spendingAnalyticsData.weekly}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                      <YAxis tickFormatter={(value) => `$${value}`} />
                      <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
                      <Bar dataKey="spending" fill="var(--color-spending)" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </TabsContent>
            <TabsContent value="monthly">
              <div className="h-[400px] w-full pt-8">
                <ChartContainer config={chartConfig}>
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart accessibilityLayer data={spendingAnalyticsData.monthly}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                       <YAxis tickFormatter={(value) => `$${value}`} />
                      <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
                      <Bar dataKey="spending" fill="var(--color-spending)" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </TabsContent>
            <TabsContent value="yearly">
              <div className="h-[400px] w-full pt-8">
                <ChartContainer config={chartConfig}>
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart accessibilityLayer data={spendingAnalyticsData.yearly}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                      <YAxis tickFormatter={(value) => `$${value}`} />
                      <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
                      <Bar dataKey="spending" fill="var(--color-spending)" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
