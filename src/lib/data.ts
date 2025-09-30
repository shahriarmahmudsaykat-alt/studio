import { restaurants as allRestaurants, menuItems as allMenuItems } from './mock-data';
import type { Restaurant } from './types';

export function getRestaurants(): Restaurant[] {
  return allRestaurants;
}

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return allRestaurants.find(r => r.slug === slug);
}

export function getMenuForRestaurant(restaurantId: string) {
  return allMenuItems.filter(item => item.restaurantId === restaurantId);
}
