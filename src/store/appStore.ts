import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../types/product';
import { Order, OrderItem } from '../types/order';

interface AppState {
  products: Product[];
  orders: Order[];
  currentOrder: Order | null;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Product) => void;
  deleteProduct: (id: string) => void;
  createOrder: () => void;
  addOrderItem: (item: OrderItem) => void;
  updateOrderItem: (id: string, updates: Partial<OrderItem>) => void;
  removeOrderItem: (id: string) => void;
  updateOrderShippingTerms: (terms: 'DAP' | 'DDP') => void;
  saveOrder: () => void;
  clearCurrentOrder: () => void;
}

const calculateOrderTotals = (items: OrderItem[]) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalDuty = items.reduce((sum, item) => sum + item.dutyAmount, 0);
  const total = subtotal + totalDuty;
  return { subtotal, totalDuty, total };
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      products: [],
      orders: [],
      currentOrder: null,

      addProduct: (product) => set((state) => ({
        products: [...state.products, product]
      })),

      updateProduct: (id, product) => set((state) => ({
        products: state.products.map(p => p.id === id ? product : p)
      })),

      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),

      createOrder: () => set({
        currentOrder: {
          id: Date.now().toString(),
          items: [],
          subtotal: 0,
          totalDuty: 0,
          total: 0,
          shippingTerms: 'DDP',
          status: 'pending'
        }
      }),

      addOrderItem: (item) => set((state) => {
        if (!state.currentOrder) return state;
        const items = [...state.currentOrder.items, item];
        const totals = calculateOrderTotals(items);
        return {
          currentOrder: {
            ...state.currentOrder,
            items,
            ...totals
          }
        };
      }),

      updateOrderItem: (id, updates) => set((state) => {
        if (!state.currentOrder) return state;
        const items = state.currentOrder.items.map(item => {
          if (item.id === id) {
            const updatedItem = { ...item, ...updates };
            const dutyAmount = (updatedItem.price * updatedItem.quantity * updatedItem.dutyRate) / 100;
            const total = (updatedItem.price * updatedItem.quantity) + dutyAmount;
            return { ...updatedItem, dutyAmount, total };
          }
          return item;
        });
        const totals = calculateOrderTotals(items);
        return {
          currentOrder: {
            ...state.currentOrder,
            items,
            ...totals
          }
        };
      }),

      removeOrderItem: (id) => set((state) => {
        if (!state.currentOrder) return state;
        const items = state.currentOrder.items.filter(item => item.id !== id);
        const totals = calculateOrderTotals(items);
        return {
          currentOrder: {
            ...state.currentOrder,
            items,
            ...totals
          }
        };
      }),

      updateOrderShippingTerms: (terms) => set((state) => {
        if (!state.currentOrder) return state;
        return {
          currentOrder: {
            ...state.currentOrder,
            shippingTerms: terms
          }
        };
      }),

      saveOrder: () => set((state) => {
        if (!state.currentOrder) return state;
        const orderWithTimestamp = {
          ...state.currentOrder,
          createdAt: new Date().toISOString()
        };
        return {
          orders: [...state.orders, orderWithTimestamp],
          currentOrder: null
        };
      }),

      clearCurrentOrder: () => set({ currentOrder: null })
    }),
    {
      name: 'crosswise-store'
    }
  )
);