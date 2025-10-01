"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/shared/logo";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Building, Bike } from "lucide-react";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <title>Google</title>
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.6 1.62-4.88 1.62-4.42 0-8-3.52-8-7.92s3.58-7.92 8-7.92c2.2 0 3.86.82 5.04 1.92l2.32-2.32C18.42 1.62 15.92 0 12.48 0 5.6 0 0 5.52 0 12.32s5.6 12.32 12.48 12.32c7.2 0 12-4.92 12-11.92 0-.8-.08-1.6-.22-2.4H12.48z" />
    </svg>
);


export default function LoginPage() {
  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would have a proper authentication system.
    // This is a simplified logic for prototyping.
    if (email.toLowerCase() === 'admin@example.com') {
      router.push('/admin');
      return;
    }
    
    switch (role) {
      case "partner":
        router.push("/partner");
        break;
      case "courier":
        router.push("/delivery");
        break;
      case "customer":
      default:
        router.push("/");
        break;
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <Logo />
          </div>
          <CardTitle className="text-2xl">Sign In</CardTitle>
          <CardDescription>
            Choose your role and enter your details to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-3">
              <Label>I am a...</Label>
              <RadioGroup defaultValue="customer" value={role} onValueChange={setRole} className="grid grid-cols-3 gap-2">
                <div>
                  <RadioGroupItem value="customer" id="customer" className="peer sr-only" />
                  <Label htmlFor="customer" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-3 text-sm hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <User className="mb-1 h-5 w-5" />
                    Customer
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="partner" id="partner" className="peer sr-only" />
                  <Label htmlFor="partner" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-3 text-sm hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <Building className="mb-1 h-5 w-5" />
                    Partner
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="courier" id="courier" className="peer sr-only" />
                  <Label htmlFor="courier" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-3 text-sm hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <Bike className="mb-1 h-5 w-5" />
                    Courier
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot password?
                </Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                </span>
            </div>
          </div>
            <Button variant="outline" className="w-full">
                <GoogleIcon className="mr-2 h-4 w-4" />
                Sign in with Google
            </Button>
          <div className="mt-6 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="#" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
