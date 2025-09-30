import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, ArrowRight, Utensils, ShoppingBasket, Truck } from 'lucide-react';
import { RestaurantCard } from '@/components/restaurant-card';
import { getRestaurants } from '@/lib/data';
import heroImage from '@/lib/hero-image';
import Link from 'next/link';

export default function Home() {
  const popularRestaurants = getRestaurants().slice(0, 4);
  const featuredStores = getRestaurants().slice(4, 8);

  const categories = [
    { name: 'Restaurants', icon: Utensils },
    { name: 'Grocery', icon: ShoppingBasket },
    { name: 'Packages', icon: Truck },
  ];

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <section className="relative h-[400px] md:h-[500px] w-full">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter">
            Your city, delivered.
          </h1>
          <p className="max-w-xl text-lg md:text-xl text-neutral-200">
            From your favorite restaurants to your weekly groceries, get it all with OmniEats.
          </p>
          <div className="w-full max-w-lg lg:max-w-xl">
            <form className="flex w-full items-center gap-2 rounded-full bg-background p-2 shadow-lg">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="What are you craving?"
                  className="w-full rounded-full border-none bg-transparent pl-12 pr-4 py-3 h-auto text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <Button type="submit" size="icon" className="rounded-full w-12 h-12 bg-primary hover:bg-primary/90">
                <ArrowRight className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>
            </form>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-16 z-10 relative">
          {categories.map((category) => (
            <Card key={category.name} className="flex flex-col items-center justify-center p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <category.icon className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-xl font-semibold">{category.name}</h3>
            </Card>
          ))}
        </section>

        <section className="py-12 md:py-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold font-headline">Popular Near You</h2>
            <Button variant="link" asChild>
              <Link href="#">See all <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold font-headline">Featured Stores</h2>
             <Button variant="link" asChild>
              <Link href="#">See all <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredStores.map((store) => (
              <RestaurantCard key={store.id} restaurant={store} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
