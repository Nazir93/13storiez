"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

export type WishlistItem = {
  id: string;
  title: string;
  price: string;
  image?: string;
};

type WishlistContextValue = {
  items: WishlistItem[];
  count: number;
  has: (id: string) => boolean;
  toggle: (item: WishlistItem) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "arshaevy_wishlist_v1";

function readStorage(): WishlistItem[] {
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

function writeStorage(items: WishlistItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("arshaevy-wishlist"));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("arshaevy-wishlist", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("arshaevy-wishlist", callback);
  };
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, readStorage, () => []);
  const [, bump] = useState(0);

  useEffect(() => {
    bump((n) => n + 1);
  }, []);

  const persist = useCallback((next: WishlistItem[]) => {
    writeStorage(next);
    bump((n) => n + 1);
  }, []);

  const has = useCallback(
    (id: string) => items.some((x) => x.id === id),
    [items]
  );

  const toggle = useCallback(
    (item: WishlistItem) => {
      const current = readStorage();
      if (current.some((x) => x.id === item.id)) {
        persist(current.filter((x) => x.id !== item.id));
      } else {
        persist([...current, item]);
      }
    },
    [persist]
  );

  const remove = useCallback(
    (id: string) => persist(readStorage().filter((x) => x.id !== id)),
    [persist]
  );

  const clear = useCallback(() => persist([]), [persist]);

  return (
    <WishlistContext.Provider
      value={{ items, count: items.length, has, toggle, remove, clear }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within WishlistProvider");
  }
  return ctx;
}
