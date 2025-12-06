import { createContext, useContext, useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Product, CartItemWithProduct } from "@shared/schema";

interface CartContextType {
  items: CartItemWithProduct[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function getSessionId(): string {
  let sessionId = localStorage.getItem("chicnest-session-id");
  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    localStorage.setItem("chicnest-session-id", sessionId);
  }
  return sessionId;
}

function getSessionHeaders(): Record<string, string> {
  return { "x-session-id": getSessionId() };
}

const CART_QUERY_KEY = ["/api/cart"] as const;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: items = [], isLoading } = useQuery<CartItemWithProduct[]>({
    queryKey: CART_QUERY_KEY,
    queryFn: async () => {
      const res = await apiRequest("GET", "/api/cart", undefined, getSessionHeaders());
      return res.json();
    },
  });

  const addMutation = useMutation({
    mutationFn: async ({ productId, quantity }: { productId: string; quantity: number }) => {
      const res = await apiRequest("POST", "/api/cart", { productId, quantity }, getSessionHeaders());
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ cartItemId, quantity }: { cartItemId: string; quantity: number }) => {
      const res = await apiRequest("PATCH", `/api/cart/${cartItemId}`, { quantity }, getSessionHeaders());
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (cartItemId: string) => {
      await apiRequest("DELETE", `/api/cart/${cartItemId}`, undefined, getSessionHeaders());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
    },
  });

  const clearMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", "/api/cart", undefined, getSessionHeaders());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
    },
  });

  const addToCart = useCallback((product: Product, quantity = 1) => {
    const existing = items.find((item) => item.productId === product.id);
    if (existing) {
      updateMutation.mutate({ cartItemId: existing.id, quantity: existing.quantity + quantity });
    } else {
      addMutation.mutate({ productId: product.id, quantity });
    }
    setIsCartOpen(true);
  }, [items, addMutation, updateMutation]);

  const removeFromCart = useCallback((productId: string) => {
    const item = items.find((i) => i.productId === productId);
    if (item) {
      removeMutation.mutate(item.id);
    }
  }, [items, removeMutation]);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const item = items.find((i) => i.productId === productId);
    if (!item) return;
    
    if (quantity < 1) {
      removeMutation.mutate(item.id);
    } else {
      updateMutation.mutate({ cartItemId: item.id, quantity });
    }
  }, [items, updateMutation, removeMutation]);

  const clearCart = useCallback(() => {
    clearMutation.mutate();
  }, [clearMutation]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
