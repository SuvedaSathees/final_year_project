import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, User } from '@/lib/types';

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;

  // Saved Plants
  savedPlants: string[];
  savePlant: (plantId: string) => void;
  removeSavedPlant: (plantId: string) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        // Mock login - in production, this would call an API
        if (email && password.length >= 6) {
          const user: User = {
            id: '1',
            name: email.split('@')[0],
            email,
            savedPlants: get().savedPlants,
            orderHistory: [],
          };
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      signup: async (name: string, email: string, password: string) => {
        // Mock signup - in production, this would call an API
        if (name && email && password.length >= 6) {
          const user: User = {
            id: '1',
            name,
            email,
            savedPlants: [],
            orderHistory: [],
          };
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      // Cart
      cart: [],
      addToCart: (product: Product) => {
        const cart = get().cart;
        const existingItem = cart.find((item) => item.id === product.id);
        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { ...product, quantity: 1 }] });
        }
      },
      removeFromCart: (productId: string) => {
        set({ cart: get().cart.filter((item) => item.id !== productId) });
      },
      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
        } else {
          set({
            cart: get().cart.map((item) =>
              item.id === productId ? { ...item, quantity } : item
            ),
          });
        }
      },
      clearCart: () => {
        set({ cart: [] });
      },
      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      // Saved Plants
      savedPlants: [],
      savePlant: (plantId: string) => {
        const savedPlants = get().savedPlants;
        if (!savedPlants.includes(plantId)) {
          set({ savedPlants: [...savedPlants, plantId] });
        }
      },
      removeSavedPlant: (plantId: string) => {
        set({
          savedPlants: get().savedPlants.filter((id) => id !== plantId),
        });
      },

      // Search
      searchQuery: '',
      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },
    }),
    {
      name: 'herbal-garden-storage',
      partialize: (state) => ({
        cart: state.cart,
        savedPlants: state.savedPlants,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);
