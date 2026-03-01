import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { Heart, MessageCircle, ShoppingBag, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d.ts";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import {
  formatPrice,
  getProductImage,
  getWhatsAppOrderLink,
} from "../utils/helpers";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, setIsOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[0] || "",
  );
  const [hovered, setHovered] = useState(false);
  const image = getProductImage(product);
  const inWishlist = isInWishlist(product.id);

  const discountedPrice =
    product.discount > 0
      ? product.price * (1 - Number(product.discount) / 100)
      : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product, selectedSize, 1);
    toast.success(`${product.name} added to cart`);
    setIsOpen(true);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(inWishlist ? "Removed from wishlist" : "Added to wishlist");
  };

  const waLink = getWhatsAppOrderLink(
    product.name,
    selectedSize || (product.sizes[0] ?? ""),
    1,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group bg-card rounded-2xl overflow-hidden border border-border transition-all duration-300"
      style={{
        boxShadow: hovered
          ? "0 24px 64px -12px oklch(0.15 0.008 285 / 0.2), 0 4px 16px -4px oklch(0.15 0.008 285 / 0.1)"
          : "0 2px 8px -2px oklch(0.15 0.008 285 / 0.06)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
      }}
    >
      <Link
        to="/products/$id"
        params={{ id: product.id.toString() }}
        className="block"
      >
        {/* Image — portrait ratio */}
        <div className="relative overflow-hidden aspect-[4/5] bg-secondary">
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover"
            style={{
              transform: hovered ? "scale(1.06)" : "scale(1)",
              transition: "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
            loading="lazy"
          />

          {/* Bottom gradient overlay on hover */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background:
                "linear-gradient(to top, oklch(0.08 0 0 / 0.7) 0%, transparent 50%)",
              opacity: hovered ? 1 : 0,
            }}
          />

          {/* Size chips on hover */}
          {product.sizes.length > 0 && (
            // biome-ignore lint/a11y/useKeyWithClickEvents: inner buttons handle keyboard; div just stops link propagation
            <div
              className="absolute bottom-3 left-3 right-10 flex flex-wrap gap-1 transition-all duration-300"
              style={{
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(8px)",
              }}
              onClick={(e) => e.preventDefault()}
            >
              {product.sizes.slice(0, 5).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`px-2 py-0.5 text-[10px] rounded font-body font-semibold transition-all duration-150 backdrop-blur-sm ${
                    selectedSize === size
                      ? "text-foreground border border-transparent"
                      : "text-white/80 border border-white/20 hover:text-white"
                  }`}
                  style={{
                    background:
                      selectedSize === size
                        ? "oklch(0.72 0.16 55)"
                        : "oklch(1 0 0 / 0.15)",
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          )}

          {/* Status badges — top left */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {!product.inStock && (
              <Badge
                variant="destructive"
                className="text-[9px] font-body font-bold uppercase tracking-wider px-2 py-0.5 shadow-md"
              >
                Out of Stock
              </Badge>
            )}
            {product.isNew && product.inStock && (
              <Badge
                className="text-[9px] font-body font-bold uppercase tracking-wider px-2 py-0.5 shadow-md text-white"
                style={{ background: "oklch(0.52 0.19 143)" }}
              >
                NEW
              </Badge>
            )}
            {product.discount > 0 && product.inStock && (
              <Badge
                className="text-[9px] font-body font-bold uppercase tracking-wider px-2 py-0.5 shadow-md text-white"
                style={{ background: "oklch(0.6 0.22 25)" }}
              >
                -{Number(product.discount)}% OFF
              </Badge>
            )}
          </div>

          {/* Wishlist heart — top right */}
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: inWishlist
                ? "oklch(0.6 0.22 25)"
                : "oklch(1 0 0 / 0.8)",
              boxShadow: "0 2px 8px oklch(0 0 0 / 0.15)",
            }}
          >
            <Heart
              className="w-4 h-4"
              style={{
                color: inWishlist ? "white" : "oklch(0.5 0.1 25)",
                fill: inWishlist ? "white" : "transparent",
              }}
            />
          </button>
        </div>

        {/* Info */}
        <div className="px-4 pt-4 pb-1">
          <h3 className="font-display text-base font-semibold text-foreground line-clamp-1 leading-snug">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-1">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-3 h-3"
                  style={{
                    color: "oklch(0.75 0.17 60)",
                    fill:
                      star <= Math.round(product.rating)
                        ? "oklch(0.75 0.17 60)"
                        : "transparent",
                  }}
                />
              ))}
            </div>
            <span className="font-body text-xs text-muted-foreground">
              {product.rating.toFixed(1)}{" "}
              <span className="text-muted-foreground/60">
                ({Number(product.reviewCount).toLocaleString("en-IN")})
              </span>
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mt-1.5">
            <p
              className="font-display text-lg font-bold"
              style={{ color: "oklch(0.15 0.008 285)" }}
            >
              {discountedPrice
                ? formatPrice(Math.round(discountedPrice))
                : formatPrice(product.price)}
            </p>
            {discountedPrice && (
              <p className="font-body text-sm text-muted-foreground line-through">
                {formatPrice(product.price)}
              </p>
            )}
          </div>
        </div>
      </Link>

      {/* Actions */}
      <div className="px-4 pb-4 pt-2 space-y-2">
        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full flex items-center justify-center gap-2 h-9 rounded-xl text-xs font-body font-semibold transition-all duration-200 ${
            product.inStock
              ? "text-background hover:opacity-90 active:scale-[0.98]"
              : "cursor-not-allowed opacity-40 bg-muted text-muted-foreground"
          }`}
          style={product.inStock ? { background: "oklch(0.15 0.008 285)" } : {}}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>

        {/* WhatsApp */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full flex items-center justify-center gap-1.5 h-8 rounded-xl text-xs font-body font-medium transition-all duration-200 border ${
            product.inStock
              ? "hover:opacity-90 active:scale-[0.98]"
              : "pointer-events-none opacity-30"
          }`}
          style={
            product.inStock
              ? {
                  color: "oklch(0.48 0.14 143)",
                  borderColor: "oklch(0.72 0.185 143 / 0.3)",
                  background: "oklch(0.72 0.185 143 / 0.06)",
                }
              : { borderColor: "oklch(0.88 0.008 90)" }
          }
          onClick={(e) => !product.inStock && e.preventDefault()}
        >
          <MessageCircle className="w-3 h-3" />
          Order via WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
