export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  content: string;
}

export type MenuCategory = 'Appetizers' | 'Steaks' | 'Entrees' | 'Sides' | 'Desserts' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  popular?: boolean;
  requiresTemperature?: boolean;
}

export interface CartItem extends MenuItem {
  cartId: string; // unique id for the cart entry (to handle duplicates with different options)
  quantity: number;
  selectedTemperature?: string;
}
