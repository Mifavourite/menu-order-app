import React, { createContext, useContext, useState } from 'react';

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

type AddToOrderInput = {
  id: number;
  name: string;
  price: number;
  quantity?: number;
};

interface OrderContextType {
  orderItems: OrderItem[];
  addToOrder: (item: AddToOrderInput) => void;
  removeFromOrder: (id: number) => void;
  clearOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const addToOrder = (item: AddToOrderInput) => {
    setOrderItems((prev) => {
      const existing = prev.find(i => i.id === item.id);
      const qtyToAdd = typeof item.quantity === 'number' ? item.quantity : 1;
      if (existing) {
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + qtyToAdd } : i
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: qtyToAdd }];
    });
  };

  const removeFromOrder = (id: number) => {
    setOrderItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearOrder = () => {
    setOrderItems([]);
  };

  return (
    <OrderContext.Provider value={{ orderItems, addToOrder, removeFromOrder, clearOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrderContext = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrderContext must be used within an OrderProvider');
  }
  return context;
};