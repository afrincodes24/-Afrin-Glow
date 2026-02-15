import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/types/store";
import { toast } from "sonner";

interface WishlistContextType {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  totalItems: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const WISHLIST_KEY = "afrin_glow_wishlist";

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem(WISHLIST_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  }, [items]);

  const addToWishlist = (product: Product) => {
    if (items.find((i) => i.id === product.id)) {
      toast.info("Already in wishlist!");
      return;
    }
    setItems((prev) => [...prev, product]);
    toast.success(`${product.name} added to wishlist! 💜`);
  };

  const removeFromWishlist = (productId: number) => {
    setItems((prev) => prev.filter((i) => i.id !== productId));
    toast.info("Removed from wishlist");
  };

  const isInWishlist = (productId: number) => items.some((i) => i.id === productId);
  const totalItems = items.length;

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isInWishlist, totalItems }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
};
