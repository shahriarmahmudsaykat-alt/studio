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
import { CheckCircle, XCircle, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"

const orders = [
  { id: 'ORD-23456', user: 'Liam Johnson', total: 45.50, status: 'Preparing', time: '2 min ago' },
  { id: 'ORD-23457', user: 'Olivia Smith', total: 12.99, status: 'Delivered', time: '5 min ago' },
  { id: 'ORD-23458', user: 'Noah Williams', total: 88.75, status: 'Pending', time: '8 min ago' },
  { id: 'ORD-23459', user: 'Emma Brown', total: 25.00, status: 'Delivered', time: '12 min ago' },
  { id: 'ORD-23460', user: 'James Jones', total: 15.25, status: 'Preparing', time: '15 min ago' },
  { id: 'ORD-23461', user: 'Sophia Garcia', total: 32.00, status: 'Pending', time: '20 min ago' },
  { id: 'ORD-23462', user: 'Benjamin Miller', total: 55.50, status: 'Out for Delivery', time: '22 min ago' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Pending':
      return <Badge variant="secondary">Pending</Badge>;
    case 'Preparing':
      return <Badge variant="outline">Preparing</Badge>;
    case 'Out for Delivery':
      return <Badge className="bg-blue-500 text-white">Out for Delivery</Badge>;
    case 'Delivered':
      return <Badge className="bg-green-600 text-white">Delivered</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};


export default function PartnerOrdersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Orders</CardTitle>
        <CardDescription>Accept, track, and manage all orders for your restaurant.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Received</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map(order => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.user}</TableCell>
                <TableCell>{getStatusBadge(order.status)}</TableCell>
                <TableCell>${order.total.toFixed(2)}</TableCell>
                <TableCell>{order.time}</TableCell>
                <TableCell className="text-right">
                  {order.status === 'Pending' ? (
                    <div className="space-x-2">
                       <Button variant="outline" size="icon" className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Print Receipt</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
