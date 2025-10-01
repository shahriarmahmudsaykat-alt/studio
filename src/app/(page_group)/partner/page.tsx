import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DollarSign, Utensils, Users, ArrowUpRight, Activity } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const recentOrders = [
  { id: 'ORD-23456', user: 'Liam Johnson', total: 45.50, status: 'Preparing' },
  { id: 'ORD-23457', user: 'Olivia Smith', total: 12.99, status: 'Delivered' },
  { id: 'ORD-23458', user: 'Noah Williams', total: 88.75, status: 'Pending' },
  { id: 'ORD-23459', user: 'Emma Brown', total: 25.00, status: 'Delivered' },
  { id: 'ORD-23460', user: 'James Jones', total: 15.25, status: 'Preparing' },
];

const recentSignups = [
    { name: "Olivia Martin", email: "olivia.martin@email.com", avatar: "https://picsum.photos/seed/u1/40/40" },
    { name: "Jackson Lee", email: "jackson.lee@email.com", avatar: "https://picsum.photos/seed/u2/40/40" },
    { name: "Isabella Nguyen", email: "isabella.nguyen@email.com", avatar: "https://picsum.photos/seed/u3/40/40" },
    { name: "William Kim", email: "will@email.com", avatar: "https://picsum.photos/seed/u4/40/40" },
    { name: "Sofia Davis", email: "sofia.davis@email.com", avatar: "https://picsum.photos/seed/u5/40/40" },
]

export default function PartnerPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,231.89</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+2350</div>
              <p className="text-xs text-muted-foreground">
                +180.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Orders Today</CardTitle>
              <Utensils className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+1,234</div>
              <p className="text-xs text-muted-foreground">
                +19% from yesterday
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Live Orders</CardTitle>
               <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+3</div>
              <p className="text-xs text-muted-foreground">
                Awaiting acceptance
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>
                  You have 265 orders this month.
                </CardDescription>
              </div>
              <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/partner/orders">
                  View All
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.slice(0,5).map(order => (
                     <TableRow key={order.id}>
                        <TableCell>
                          <div className="font-medium">{order.user}</div>
                          <div className="hidden text-sm text-muted-foreground md:inline">
                            {order.id}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary' } className={order.status === 'Delivered' ? 'bg-green-600' : ''}>
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                      </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>New Sign-ups</CardTitle>
              <CardDescription>
                You gained 5 new customers this week.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                {recentSignups.map(signup => (
                    <div key={signup.email} className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                        <AvatarImage src={signup.avatar} alt="Avatar" />
                        <AvatarFallback>{signup.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">
                            {signup.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {signup.email}
                        </p>
                        </div>
                    </div>
                ))}
            </CardContent>
          </Card>
        </div>
    </>
  )
}
