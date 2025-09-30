"use client";

import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Trash2, ArrowRight } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { SheetFooter } from "./ui/sheet";

export function CartSheetContent() {
  const { cartItems, removeItem, getCartTotal, getCartCount } = useCart();
  const cartCount = getCartCount();
  const cartTotal = getCartTotal();

  if (cartCount === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <h3 className="font-semibold text-lg">Your cart is empty</h3>
        <p className="text-muted-foreground">Add items from a restaurant to get started.</p>
        <SheetFooter className="w-full">
          <Button asChild className="w-full">
            <Link href="/">Start Shopping</Link>
          </Button>
        </SheetFooter>
      </div>
    );
  }

  return (
    <>
      <ScrollArea className="flex-1 -mx-6">
        <div className="px-6 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <div className="relative h-16 w-16 rounded-md overflow-hidden">
                <Image
                  src={item.imageUrl || `https://picsum.photos/seed/${item.id}/100/100`}
                  alt={item.name}
                  data-ai-hint={item.imageHint}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-grow">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                <p className="text-sm font-semibold">${item.price.toFixed(2)}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                <Trash2 className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
      <SheetFooter className="mt-auto flex-col gap-4 !space-x-0 w-full pt-4">
        <Separator />
        <div className="flex justify-between items-center font-semibold text-lg">
          <span>Subtotal</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
        <Button asChild size="lg" className="w-full">
            <Link href="/checkout">
                Go to Checkout <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </SheetFooter>
    </>
  );
}
