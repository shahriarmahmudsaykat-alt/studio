export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  rating: number;
  reviews: number;
  cuisine: string;
  deliveryTime: string;
  priceRange: string;
  imageUrl: string;
  imageHint: string;
  categories: string[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  imageHint?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  restaurantId: string;
  items: { menuItemId: string; quantity: number }[];
  total: number;
  status: 'pending' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  createdAt: string;
  deliveryAddress: string;
}
