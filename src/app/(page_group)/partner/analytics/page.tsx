"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const monthlySalesData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 3000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 4500 },
  { month: "May", sales: 6000 },
  { month: "Jun", sales: 5500 },
  { month: "Jul", sales: 7000 },
];

const popularItemsData = [
  { name: "Margherita Pizza", orders: 1200 },
  { name: "Spaghetti Carbonara", orders: 950 },
  { name: "Pepperoni Pizza", orders: 800 },
  { name: "Garlic Bread", orders: 600 },
  { name: "Caesar Salad", orders: 450 },
];

const chartConfig = {
    sales: {
        label: "Sales",
        color: "hsl(var(--primary))",
    },
    orders: {
        label: "Orders",
        color: "hsl(var(--accent))",
    }
}


export default function PartnerAnalyticsPage() {
  return (
    <div className="space-y-6">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>Peak Hours</CardTitle>
              <CardDescription>Your busiest time of the day.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">7:00 PM - 9:00 PM</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Average Order Value</CardTitle>
              <CardDescription>The average amount spent per order.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">$32.50</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top Customer</CardTitle>
              <CardDescription>Your most frequent customer.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-bold">John Doe</p>
              <p className="text-sm text-muted-foreground">25 orders this month</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Customer Rating</CardTitle>
              <CardDescription>Your average rating from customers.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">4.8 ★</p>
            </CardContent>
          </Card>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Sales</CardTitle>
            <CardDescription>Your sales performance over the last 7 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                <BarChart accessibilityLayer data={monthlySalesData}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `$${value / 1000}k`} />
                     <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Most Popular Items</CardTitle>
            <CardDescription>Your best-selling menu items.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                <BarChart accessibilityLayer data={popularItemsData} layout="vertical">
                    <CartesianGrid horizontal={false} />
                    <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={8} width={120} />
                    <XAxis type="number" hide />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                    <Bar dataKey="orders" fill="var(--color-orders)" radius={4} />
                </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
