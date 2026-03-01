import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import {
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../context/CartContext";
import {
  formatPrice,
  getProductImage,
  getWhatsAppCartLink,
} from "../utils/helpers";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeFromCart,
    updateQuantity,
    totalPrice,
    totalItems,
  } = useCart();
  const navigate = useNavigate();

  const waItems = items.map((item) => ({
    name: item.product.name,
    size: item.size,
    quantity: item.quantity,
    price: item.product.price,
  }));

  const waLink = getWhatsAppCartLink(waItems);

  const handleCheckout = () => {
    setIsOpen(false);
    navigate({ to: "/checkout" });
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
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
                <ShoppingBag className="w-5 h-5 text-foreground" />
                <h2 className="font-display text-lg font-semibold">
                  Your Cart{" "}
                  {totalItems > 0 && (
                    <span className="font-body text-sm font-normal text-muted-foreground">
                      ({totalItems} {totalItems === 1 ? "item" : "items"})
                    </span>
                  )}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-5">
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                  <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                </div>
                <div className="text-center">
                  <p className="font-display text-lg font-semibold text-foreground">
                    Your cart is empty
                  </p>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    Add some shoes to get started!
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                  className="mt-2"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                <ScrollArea className="flex-1 px-5 py-4">
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-3 bg-secondary/50 rounded-xl p-3"
                      >
                        {/* Image */}
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                          <img
                            src={getProductImage(item.product)}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-sm font-semibold text-foreground line-clamp-1">
                            {item.product.name}
                          </h4>
                          <p className="font-body text-xs text-muted-foreground mt-0.5">
                            Size:{" "}
                            <span className="font-semibold text-foreground">
                              {item.size}
                            </span>
                          </p>
                          <p className="font-display text-sm font-bold text-foreground mt-1">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>

                          {/* Qty + Remove */}
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center border border-border rounded-lg overflow-hidden">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.quantity - 1,
                                  )
                                }
                                className="w-7 h-7 flex items-center justify-center hover:bg-secondary transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center font-body text-xs font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.quantity + 1,
                                  )
                                }
                                className="w-7 h-7 flex items-center justify-center hover:bg-secondary transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(item.product.id, item.size)
                              }
                              className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors rounded"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Footer */}
                <div className="px-5 py-4 border-t border-border space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">
                      Subtotal
                    </span>
                    <span className="font-display text-xl font-bold text-foreground">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    {/* Checkout button */}
                    <Button
                      className="w-full font-body text-sm font-semibold gap-2 h-11"
                      style={{
                        background: "oklch(0.14 0.009 285)",
                        color: "white",
                      }}
                      onClick={handleCheckout}
                    >
                      <CreditCard className="w-4 h-4" />
                      Proceed to Checkout
                    </Button>

                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-body font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
                      style={{ background: "oklch(0.72 0.185 143)" }}
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order via WhatsApp
                    </a>
                    <Button
                      variant="outline"
                      className="w-full font-body text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      Continue Shopping
                    </Button>
                  </div>

                  <p className="text-center font-body text-xs text-muted-foreground">
                    Free delivery on orders above ₹999
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
