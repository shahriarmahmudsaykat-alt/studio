import Link from 'next/link';
import Image from 'next/image';
import { Star, Clock } from 'lucide-react';
import type { Restaurant } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurants/${restaurant.slug}`} className="group">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        <div className="relative h-48 w-full">
          <Image
            src={restaurant.imageUrl}
            alt={restaurant.name}
            data-ai-hint={restaurant.imageHint}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <CardHeader>
          <CardTitle className="truncate">{restaurant.name}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
             <Badge variant="outline">{restaurant.cuisine}</Badge>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>{restaurant.rating}</span>
            </div>
          </div>
        </CardContent>
         <div className="border-t p-4 text-sm text-muted-foreground flex items-center justify-end gap-2">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime}</span>
        </div>
      </Card>
    </Link>
  );
}
