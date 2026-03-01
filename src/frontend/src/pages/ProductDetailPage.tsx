import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Shield,
  ShoppingBag,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import {
  useGetProductById,
  useGetProductsByCategory,
} from "../hooks/useQueries";
import {
  formatPrice,
  getProductImage,
  getWhatsAppOrderLink,
} from "../utils/helpers";

// Mock review pool — cycled by product id
const REVIEW_POOL = [
  {
    name: "Rohit Sharma",
    rating: 5,
    comment:
      "Absolutely love the quality! Fits perfectly and arrived within 2 days. Highly recommend.",
    date: "Jan 2026",
  },
  {
    name: "Priya Patel",
    rating: 5,
    comment:
      "Amazing product, looks exactly like the image. Great value for money!",
    date: "Feb 2026",
  },
  {
    name: "Arjun Mehta",
    rating: 4,
    comment:
      "Sturdy and comfortable. Wore them all day and had zero discomfort. Will buy again.",
    date: "Jan 2026",
  },
  {
    name: "Sneha Gupta",
    rating: 5,
    comment:
      "Great purchase! The shoes are premium quality and the packaging was very professional.",
    date: "Dec 2025",
  },
  {
    name: "Vikram Singh",
    rating: 4,
    comment:
      "Good quality product. Slight delay in delivery but worth it. Customer support was helpful.",
    date: "Jan 2026",
  },
  {
    name: "Anjali Nair",
    rating: 5,
    comment:
      "Perfect fit! I ordered one size up as suggested and they fit like a glove. Love them!",
    date: "Feb 2026",
  },
  {
    name: "Rahul Verma",
    rating: 4,
    comment:
      "Nice shoes. The material feels premium and the sole is very comfortable for long walks.",
    date: "Jan 2026",
  },
  {
    name: "Pooja Iyer",
    rating: 5,
    comment:
      "I bought these as a gift and they were a huge hit! Beautifully packaged, very impressed.",
    date: "Dec 2025",
  },
  {
    name: "Karan Malhotra",
    rating: 5,
    comment:
      "Excellent build quality. The stitching is top-notch and the colour is exactly as shown.",
    date: "Feb 2026",
  },
  {
    name: "Divya Krishnamurthy",
    rating: 3,
    comment:
      "Decent shoes for the price. Took a while to break in but comfortable now.",
    date: "Jan 2026",
  },
  {
    name: "Saurabh Tiwari",
    rating: 5,
    comment:
      "StepStyle never disappoints. Third order and each time the quality has been consistent.",
    date: "Feb 2026",
  },
  {
    name: "Meera Joshi",
    rating: 4,
    comment:
      "Very stylish and comfortable. Got many compliments wearing these to work.",
    date: "Jan 2026",
  },
  {
    name: "Aarav Pandey",
    rating: 5,
    comment:
      "Best shoes I've bought online. Super comfortable and the sizing guide was accurate.",
    date: "Dec 2025",
  },
  {
    name: "Kavya Reddy",
    rating: 4,
    comment:
      "Love the design! They're lightweight and look premium. Happy with the purchase.",
    date: "Feb 2026",
  },
  {
    name: "Nikhil Bose",
    rating: 5,
    comment:
      "Fast delivery, great quality, and the WhatsApp support was super responsive. 10/10!",
    date: "Jan 2026",
  },
];

function StarDisplay({
  rating,
  size = "sm",
}: { rating: number; size?: "sm" | "lg" }) {
  const iconClass = size === "lg" ? "w-5 h-5" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={iconClass}
          style={{
            color: "oklch(0.75 0.17 60)",
            fill:
              star <= Math.round(rating)
                ? "oklch(0.75 0.17 60)"
                : "transparent",
          }}
        />
      ))}
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams({ from: "/products/$id" });
  const productId = BigInt(id);

  const { data: product, isLoading } = useGetProductById(productId);
  const { data: relatedProducts } = useGetProductsByCategory(
    product?.category ?? "",
  );

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const { addToCart, setIsOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize) {
      toast.error("Please select a size first");
      return;
    }
    addToCart(product, selectedSize, qty);
    toast.success(`${product.name} added to cart`);
    setIsOpen(true);
  };

  const handleWishlist = () => {
    if (!product) return;
    toggleWishlist(product);
    toast.success(
      isInWishlist(product.id) ? "Removed from wishlist" : "Added to wishlist",
    );
  };

  if (isLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex gap-2">
              {["sk1", "sk2", "sk3", "sk4", "sk5"].map((k) => (
                <Skeleton key={k} className="h-10 w-14" />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="text-6xl mb-4">👟</div>
        <h1 className="font-display text-2xl font-bold">Product not found</h1>
        <p className="mt-2 font-body text-muted-foreground">
          This shoe might be sold out or removed.
        </p>
        <Link to="/products" search={{}}>
          <Button variant="outline" className="mt-6 font-body">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
          </Button>
        </Link>
      </main>
    );
  }

  const image = getProductImage(product);
  const waLink = getWhatsAppOrderLink(
    product.name,
    selectedSize || (product.sizes[0] ?? ""),
    qty,
  );
  const related = (relatedProducts ?? [])
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const inWishlist = isInWishlist(product.id);

  const discountedPrice =
    product.discount > 0
      ? product.price * (1 - Number(product.discount) / 100)
      : null;

  // Generate 5 reviews based on product id
  const reviews = Array.from({ length: 5 }, (_, i) => {
    const idx = (Number(product.id) + i) % REVIEW_POOL.length;
    return REVIEW_POOL[idx];
  });

  const avgRating = product.rating;

  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 font-body text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to="/products"
            search={{}}
            className="hover:text-foreground transition-colors"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">
            {product.name}
          </span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
              <img
                src={image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {!product.inStock && (
              <div className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center">
                <Badge
                  variant="destructive"
                  className="text-base px-6 py-2 font-body font-semibold"
                >
                  Out of Stock
                </Badge>
              </div>
            )}
            {product.discount > 0 && product.inStock && (
              <div className="absolute top-4 left-4">
                <Badge
                  className="text-sm font-body font-bold px-3 py-1.5 shadow-lg text-white"
                  style={{ background: "oklch(0.6 0.22 25)" }}
                >
                  -{Number(product.discount)}% OFF
                </Badge>
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            {/* Category + status + brand */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-foreground text-background font-body text-xs uppercase tracking-wider">
                <Tag className="w-3 h-3 mr-1" />
                {product.category}
              </Badge>
              {product.brand && (
                <Badge
                  variant="outline"
                  className="font-body text-xs uppercase tracking-wider"
                >
                  {product.brand}
                </Badge>
              )}
              {product.featured && (
                <Badge className="bg-accent text-accent-foreground font-body text-xs uppercase tracking-wider">
                  ⭐ Featured
                </Badge>
              )}
              {product.isNew && (
                <Badge
                  className="font-body text-xs uppercase tracking-wider text-white"
                  style={{ background: "oklch(0.52 0.19 143)" }}
                >
                  NEW
                </Badge>
              )}
              {!product.inStock && (
                <Badge variant="destructive" className="font-body text-xs">
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Name */}
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <StarDisplay rating={avgRating} size="lg" />
              <span className="font-body text-sm text-muted-foreground">
                {avgRating.toFixed(1)} (
                {Number(product.reviewCount).toLocaleString("en-IN")} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <p className="font-display text-3xl font-bold text-foreground">
                {discountedPrice
                  ? formatPrice(Math.round(discountedPrice))
                  : formatPrice(product.price)}
              </p>
              {discountedPrice && (
                <p className="font-body text-xl text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </p>
              )}
              {discountedPrice && (
                <span
                  className="font-body text-sm font-bold"
                  style={{ color: "oklch(0.5 0.18 143)" }}
                >
                  Save{" "}
                  {formatPrice(product.price - Math.round(discountedPrice))}
                </span>
              )}
            </div>

            {/* Delivery info */}
            <p className="font-body text-xs text-muted-foreground flex items-center gap-1">
              <Package className="w-3 h-3" />
              Free delivery on orders above ₹999
            </p>

            {/* Description */}
            <p className="font-body text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide">
                  Select Size (UK)
                </h3>
                {selectedSize && (
                  <span className="font-body text-xs text-muted-foreground">
                    Selected: <strong>{selectedSize}</strong>
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] px-3 py-2 rounded-lg border text-sm font-body font-medium transition-all duration-150 ${
                      selectedSize === size
                        ? "bg-foreground text-background border-foreground shadow-md scale-105"
                        : "border-border text-foreground hover:border-foreground/60 hover:bg-secondary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="mt-2 font-body text-xs text-muted-foreground">
                  Please select a size to continue
                </p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
                Quantity
              </h3>
              <div className="flex items-center border border-border rounded-xl w-fit overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                  aria-label="Decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-body font-semibold text-foreground">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                  aria-label="Increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="flex-1 font-body font-semibold gap-2 bg-foreground text-background hover:bg-foreground/90"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingBag className="w-4 h-4" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>

              {/* Wishlist */}
              <Button
                size="lg"
                variant="outline"
                className="sm:w-14 gap-2 font-body"
                onClick={handleWishlist}
                aria-label={
                  inWishlist ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <Heart
                  className="w-4 h-4"
                  style={{
                    color: inWishlist ? "oklch(0.6 0.22 25)" : undefined,
                    fill: inWishlist ? "oklch(0.6 0.22 25)" : "transparent",
                  }}
                />
                <span className="sm:hidden">
                  {inWishlist ? "Wishlisted" : "Wishlist"}
                </span>
              </Button>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-body font-semibold text-white transition-all ${
                  product.inStock
                    ? "hover:opacity-90"
                    : "opacity-50 pointer-events-none"
                }`}
                style={{ background: "oklch(0.72 0.185 143)" }}
                onClick={(e) => !product.inStock && e.preventDefault()}
              >
                <MessageCircle className="w-4 h-4" />
                Order via WhatsApp
              </a>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: <Truck className="w-4 h-4" />, text: "Free Delivery" },
                {
                  icon: <RotateCcw className="w-4 h-4" />,
                  text: "7-Day Return",
                },
                { icon: <Shield className="w-4 h-4" />, text: "100% Genuine" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex flex-col items-center gap-1 p-3 rounded-xl border border-border bg-secondary/30 text-center"
                >
                  <span className="text-muted-foreground">{badge.icon}</span>
                  <span className="font-body text-xs text-muted-foreground">
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Customer Reviews ─────────────────────────── */}
        <section className="mt-16 pt-12 border-t border-border">
          <div className="flex items-start justify-between mb-8 gap-6 flex-wrap">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Customer Reviews
              </h2>
              <p className="font-body text-sm text-muted-foreground mt-1">
                Based on {Number(product.reviewCount).toLocaleString("en-IN")}{" "}
                verified purchases
              </p>
            </div>
            {/* Average rating */}
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-secondary/50 border border-border">
              <div className="text-center">
                <p
                  className="font-display text-5xl font-bold"
                  style={{ color: "oklch(0.75 0.17 60)" }}
                >
                  {avgRating.toFixed(1)}
                </p>
                <StarDisplay rating={avgRating} size="lg" />
                <p className="font-body text-xs text-muted-foreground mt-1">
                  out of 5
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {reviews.map((review, i) => (
              <motion.div
                key={`${review.name}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl bg-card border border-border"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm text-white flex-shrink-0"
                      style={{ background: "oklch(0.14 0.009 285)" }}
                    >
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-foreground">
                        {review.name}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        Verified Purchase · {review.date}
                      </p>
                    </div>
                  </div>
                  <StarDisplay rating={review.rating} />
                </div>
                <p className="font-body text-sm text-foreground/80 leading-relaxed">
                  {review.comment}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <Separator className="my-12" />

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {related.map((p, index) => (
                <ProductCard key={p.id.toString()} product={p} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
