export interface MenuItemType {
  id: number;
  name: string;
  price: number;
  category?: string;
  description?: string;
}

const menuItems: MenuItemType[] = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: 12.99,
    category: "Pizza",
    description: "Classic pizza with fresh mozzarella and basil.",
  },
  {
    id: 2,
    name: "Caesar Salad",
    price: 9.99,
    category: "Salad",
    description: "Crisp romaine lettuce with Caesar dressing and croutons.",
  },
  {
    id: 3,
    name: "Spaghetti Carbonara",
    price: 14.99,
    category: "Pasta",
    description: "Pasta with creamy sauce, pancetta, and parmesan.",
  },
  {
    id: 4,
    name: "Grilled Chicken Sandwich",
    price: 11.99,
    category: "Sandwich",
    description: "Juicy grilled chicken with lettuce and tomato on a bun.",
  },
  {
    id: 5,
    name: "Chocolate Cake",
    price: 6.99,
    category: "Dessert",
    description: "Rich chocolate cake with a creamy frosting.",
  },
];

export default menuItems;