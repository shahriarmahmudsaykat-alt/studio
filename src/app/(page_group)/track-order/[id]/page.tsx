import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { CheckCircle, Circle, Loader, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dynamic = 'force-dynamic';

// Since order IDs are dynamic, we return an empty array.
// This tells Next.js to generate these pages on-demand (server-side rendering)
// instead of trying to generate them at build time.
export async function generateStaticParams() {
  return [];
}


const STEPS = [
  { status: 'Order Placed', icon: CheckCircle, completed: true },
  { status: 'Preparing', icon: Loader, completed: true, isCurrent: false, className: "animate-spin" },
  { status: 'Out for Delivery', icon: Bike, completed: false, isCurrent: true },
  { status: 'Delivered', icon: Circle, completed: false, isCurrent: false },
];

export default function TrackOrderPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Track Your Order</h1>
        <p className="text-muted-foreground mt-2">Order ID: #{params.id}</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="relative h-80 md:h-[500px] w-full bg-muted">
              <Image
                src="https://picsum.photos/seed/map/1200/800"
                alt="Map showing delivery route"
                data-ai-hint="city map"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute top-4 right-4">
                  <Card className="bg-background/80 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Estimated Arrival</CardTitle>
                        <CardDescription>Your courier is on the way!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">15-20 min</p>
                    </CardContent>
                  </Card>
              </div>
            </div>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Order Status</CardTitle>
              <CardDescription>Pizzeria Delizioso</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative pl-4">
                <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-border"></div>
                {STEPS.map((step, index) => (
                  <div key={index} className="relative flex items-start gap-4 mb-8">
                    <div className="z-10 mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-background">
                       <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step.completed ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        <step.icon className={`h-5 w-5 ${step.className || ''} ${step.isCurrent ? 'text-primary' : ''}`} />
                       </div>
                    </div>
                    <div>
                      <h4 className={`font-semibold ${step.isCurrent ? 'text-primary' : ''}`}>{step.status}</h4>
                      {step.isCurrent && <p className="text-sm text-muted-foreground">Your order is on its way.</p>}
                    </div>
                  </div>
                ))}
              </div>
               <Separator className="my-6" />
               <div className="space-y-4">
                 <h4 className="font-semibold">Your Courier</h4>
                 <div className="flex items-center gap-4">
                    <Image src="https://picsum.photos/seed/courier/100/100" alt="Courier" width={50} height={50} className="rounded-full" />
                    <div>
                        <p className="font-medium">Alex R.</p>
                        <p className="text-sm text-muted-foreground">Rating: 4.9 ★</p>
                    </div>
                 </div>
                 <Button variant="outline" className="w-full">Contact Courier</Button>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
