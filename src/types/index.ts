export interface MenuItemType {
  id: number;
  name: string;
  description?: string;
  price: number | string;
  category?: string;
  quantity?: number;
}

export interface OrderItemType {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

/** Theme */
export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

/** Order context shape used across the app */
export interface OrderContextType {
  orderItems: OrderItemType[];
  addToOrder: (item: { id: number; name: string; price: number; quantity?: number }) => void;
  removeFromOrder: (id: number) => void;
  clearOrder: () => void;
  // totalPrice may be computed elsewhere; include if you prefer:
  // totalPrice?: number;
}