"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

export type CartItem = {
  id: string;
  title: string;
  price: string;
  image?: string;
  size?: string;
  color?: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string, size?: string) => void;
  updateQuantity: (id: string, quantity: number, size?: string) => void;
  clear: () => void;
};

/** Parse prices like "12 900 ₽", "12900", "12900.50". */
export function parsePrice(value: string | number | null | undefined): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (!value) return 0;
  const normalized = String(value).replace(/[^\d.,]/g, "").replace(",", ".");
  const n = Number.parseFloat(normalized);
  return Number.isFinite(n) ? n : 0;
}

export function formatRub(amount: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(amount);
}

const STORAGE_KEY = "arshaevy_cart_v1";

function readStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(items: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("arshaevy-cart"));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("arshaevy-cart", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("arshaevy-cart", callback);
  };
}

function useCartItems(): CartItem[] {
  return useSyncExternalStore(subscribe, readStorage, () => []);
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useCartItems();
  const [, bump] = useState(0);

  useEffect(() => {
    // Ensure first paint after hydration sees storage
    bump((n) => n + 1);
  }, []);

  const persist = useCallback((next: CartItem[]) => {
    writeStorage(next);
    bump((n) => n + 1);
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const current = readStorage();
      const keyMatch = (x: CartItem) =>
        x.id === item.id && (x.size || "") === (item.size || "");
      const existing = current.find(keyMatch);
      let next: CartItem[];
      if (existing) {
        next = current.map((x) =>
          keyMatch(x)
            ? { ...x, quantity: x.quantity + (item.quantity || 1) }
            : x
        );
      } else {
        next = [...current, { ...item, quantity: item.quantity || 1 }];
      }
      persist(next);
    },
    [persist]
  );

  const removeItem = useCallback(
    (id: string, size?: string) => {
      persist(
        readStorage().filter(
          (x) => !(x.id === id && (x.size || "") === (size || ""))
        )
      );
    },
    [persist]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number, size?: string) => {
      if (quantity <= 0) {
        removeItem(id, size);
        return;
      }
      persist(
        readStorage().map((x) =>
          x.id === id && (x.size || "") === (size || "")
            ? { ...x, quantity }
            : x
        )
      );
    },
    [persist, removeItem]
  );

  const clear = useCallback(() => persist([]), [persist]);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        subtotal,
        addItem,
        removeItem,
        updateQuantity,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
