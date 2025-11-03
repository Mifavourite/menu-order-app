export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
};

export type OrderItem = {
  item: MenuItem;
  quantity: number;
};

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

export interface OrderContextType {
  items: OrderItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  clearOrder: () => void;
  totalPrice: number;
}