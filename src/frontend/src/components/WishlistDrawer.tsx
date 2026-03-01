import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { formatPrice, getProductImage } from "../utils/helpers";

export default function WishlistDrawer() {
  const { isWishlistOpen, setWishlistOpen, wishlistItems, removeFromWishlist } =
    useWishlist();
  const { addToCart, setIsOpen: setCartOpen } = useCart();

  const handleMoveToCart = (product: (typeof wishlistItems)[0]) => {
    const defaultSize = product.sizes[0] ?? "7";
    addToCart(product, defaultSize, 1);
    removeFromWishlist(product.id);
    toast.success(`${product.name} moved to cart`);
    setWishlistOpen(false);
    setCartOpen(true);
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isWishlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={() => setWishlistOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-96 bg-background z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Heart
                  className="w-5 h-5"
                  style={{ color: "oklch(0.6 0.22 25)" }}
                />
                <h2 className="font-display text-lg font-semibold">
                  Wishlist{" "}
                  {wishlistItems.length > 0 && (
                    <span className="font-body text-sm font-normal text-muted-foreground">
                      ({wishlistItems.length}{" "}
                      {wishlistItems.length === 1 ? "item" : "items"})
                    </span>
                  )}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setWishlistOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            {wishlistItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-5">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.97 0.01 25)" }}
                >
                  <Heart
                    className="w-10 h-10"
                    style={{ color: "oklch(0.8 0.12 25)" }}
                  />
                </div>
                <div className="text-center">
                  <p className="font-display text-lg font-semibold text-foreground">
                    Your wishlist is empty
                  </p>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    Save your favourite shoes here!
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setWishlistOpen(false)}
                  className="mt-2"
                >
                  Browse Products
                </Button>
              </div>
            ) : (
              <>
                <ScrollArea className="flex-1 px-5 py-4">
                  <div className="space-y-4">
                    {wishlistItems.map((product) => (
                      <motion.div
                        key={product.id.toString()}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-3 bg-secondary/50 rounded-xl p-3"
                      >
                        {/* Image */}
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                          <img
                            src={getProductImage(product)}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-sm font-semibold text-foreground line-clamp-1">
                            {product.name}
                          </h4>
                          <p className="font-body text-xs text-muted-foreground mt-0.5">
                            {product.brand}
                          </p>
                          <p className="font-display text-sm font-bold text-foreground mt-1">
                            {formatPrice(product.price)}
                          </p>

                          {/* Actions */}
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => handleMoveToCart(product)}
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-body font-semibold text-background transition-colors hover:opacity-90"
                              style={{ background: "oklch(0.14 0.009 285)" }}
                            >
                              <ShoppingBag className="w-3 h-3" />
                              Move to Cart
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromWishlist(product.id)}
                              className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors rounded"
                              aria-label="Remove from wishlist"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="px-5 py-4 border-t border-border space-y-3">
                  <Separator />
                  <Button
                    className="w-full font-body text-sm"
                    style={{
                      background: "oklch(0.14 0.009 285)",
                      color: "white",
                    }}
                    onClick={() => {
                      for (const product of wishlistItems) {
                        const defaultSize = product.sizes[0] ?? "7";
                        addToCart(product, defaultSize, 1);
                      }
                      setWishlistOpen(false);
                      setCartOpen(true);
                      toast.success("All wishlist items moved to cart!");
                    }}
                  >
                    Move All to Cart
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full font-body text-sm"
                    onClick={() => setWishlistOpen(false)}
                  >
                    Continue Shopping
                  </Button>
                </div>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
