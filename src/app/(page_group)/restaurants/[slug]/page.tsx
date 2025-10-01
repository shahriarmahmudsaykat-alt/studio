import { getRestaurantBySlug, getMenuForRestaurant, getRestaurants } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, Clock, DollarSign, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MenuItemCard } from "@/components/menu-item-card";

export async function generateStaticParams() {
  const restaurants = getRestaurants();
 
  return restaurants.map((restaurant) => ({
    slug: restaurant.slug,
  }))
}

export default function RestaurantPage({ params }: { params: { slug: string } }) {
  const restaurant = getRestaurantBySlug(params.slug);

  if (!restaurant) {
    notFound();
  }

  const menuItems = getMenuForRestaurant(restaurant.id);
  const menuCategories = restaurant.categories;

  return (
    <div>
      <section className="relative h-64 md:h-80 w-full">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          data-ai-hint={restaurant.imageHint}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 text-white">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">{restaurant.name}</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-lg mb-6">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold">{restaurant.rating}</span>
            <span className="text-muted-foreground">({restaurant.reviews} reviews)</span>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-muted-foreground" />
            <span>{restaurant.cuisine}</span>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-muted-foreground" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <Separator orientation="vertical" className="h-6" />
           <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-muted-foreground" />
            <span>{restaurant.priceRange}</span>
          </div>
        </div>

        <Tabs defaultValue={menuCategories[0]} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto">
            {menuCategories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {menuItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
