import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bike } from "lucide-react";

const orders = [
  { id: 'ORD-12345', restaurant: 'Pizzeria Delizioso', address: '123 Main St', status: 'out-for-delivery' },
  { id: 'ORD-12346', restaurant: 'Sushi Junction', address: '456 Oak Ave', status: 'pending' },
  { id: 'ORD-12347', restaurant: 'Taco Town', address: '789 Pine Ln', status: 'pending' },
  { id: 'ORD-12348', restaurant: 'The Green Bowl', address: '101 Maple Dr', status: 'completed' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'out-for-delivery':
      return <Badge variant="default" className="bg-blue-500">Out for Delivery</Badge>;
    case 'pending':
      return <Badge variant="secondary">Pending Pickup</Badge>;
    case 'completed':
      return <Badge variant="default" className="bg-green-600">Delivered</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

export default function DeliveryPage() {
  return (
    <div className="bg-muted/40 min-h-screen">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="flex items-center gap-4 mb-8">
          <Bike className="h-10 w-10 text-primary" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline">Delivery Dashboard</h1>
            <p className="text-muted-foreground">Manage your deliveries efficiently.</p>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>My Orders</CardTitle>
            <CardDescription>Here are the orders assigned to you.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Restaurant</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.restaurant}</TableCell>
                    <TableCell>{order.address}</TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
