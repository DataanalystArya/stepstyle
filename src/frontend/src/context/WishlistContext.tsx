import type React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Product } from "../backend.d.ts";

interface WishlistContextType {
  wishlistItems: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: bigint) => void;
  isInWishlist: (productId: bigint) => boolean;
  toggleWishlist: (product: Product) => void;
  totalWishlistItems: number;
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

const WISHLIST_STORAGE_KEY = "stepstyle_wishlist";

function serializeWishlist(items: Product[]): string {
  return JSON.stringify(items.map((p) => ({ ...p, id: p.id.toString() })));
}

function deserializeWishlist(raw: string): Product[] {
  try {
    const parsed = JSON.parse(raw);
    return parsed.map((p: { id: string; [key: string]: unknown }) => ({
      ...p,
      id: BigInt(p.id),
    }));
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return stored ? deserializeWishlist(stored) : [];
  });
  const [isWishlistOpen, setWishlistOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      serializeWishlist(wishlistItems),
    );
  }, [wishlistItems]);

  const addToWishlist = useCallback((product: Product) => {
    setWishlistItems((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev;
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: bigint) => {
    setWishlistItems((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const isInWishlist = useCallback(
    (productId: bigint) => wishlistItems.some((p) => p.id === productId),
    [wishlistItems],
  );

  const toggleWishlist = useCallback((product: Product) => {
    setWishlistItems((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  }, []);

  const totalWishlistItems = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        totalWishlistItems,
        isWishlistOpen,
        setWishlistOpen,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
