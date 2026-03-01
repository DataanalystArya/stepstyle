import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  MessageCircle,
  RotateCcw,
  Shield,
  Star,
  Tag,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import {
  useGetAllProducts,
  useGetFeaturedProducts,
  useGetNewArrivals,
} from "../hooks/useQueries";
import { CATEGORY_LIST, getWhatsAppContactLink } from "../utils/helpers";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

function SectionHeading({
  title,
  subtitle,
  light = false,
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span
          className="block h-px w-8 rounded-full"
          style={{ background: "oklch(0.72 0.16 55)" }}
        />
        {subtitle && (
          <p
            className={`font-body text-xs font-semibold uppercase tracking-[0.15em] ${light ? "text-background/50" : "text-muted-foreground"}`}
          >
            {subtitle}
          </p>
        )}
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold leading-tight ${light ? "text-background" : "text-foreground"}`}
      >
        {title}
      </h2>
    </div>
  );
}

// Countdown to end-of-season sale
function Countdown() {
  const [time, setTime] = useState({ h: 11, m: 59, s: 47 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return { h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-2">
      <Clock className="w-4 h-4 opacity-80" />
      <span className="font-display font-bold text-xl tabular-nums">
        {pad(time.h)}:{pad(time.m)}:{pad(time.s)}
      </span>
    </div>
  );
}

export default function HomePage() {
  const { data: featuredProducts, isLoading: loadingFeatured } =
    useGetFeaturedProducts();
  const { data: newArrivalsData, isLoading: loadingNew } = useGetNewArrivals();
  const { data: allProducts, isLoading: loadingAll } = useGetAllProducts();
  const navigate = useNavigate();

  // Use new arrivals if available, else fallback to allProducts slice
  const newArrivals =
    (newArrivalsData && newArrivalsData.length > 0
      ? newArrivalsData
      : allProducts) ?? [];

  return (
    <main>
      {/* ── Hero ────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-foreground">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-banner-v2.dim_1400x600.jpg"
            alt="StepStyle — Premium Shoe Store"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-2xl"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-6"
            >
              <span
                className="block h-px w-12 rounded-full"
                style={{ background: "oklch(0.72 0.16 55)" }}
              />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-background/60">
                New Collection 2026
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display font-bold text-background leading-[1.0] tracking-tight"
            >
              <span className="block text-5xl sm:text-6xl lg:text-7xl">
                Walk in
              </span>
              <span
                className="block text-6xl sm:text-7xl lg:text-8xl italic"
                style={{ color: "oklch(0.72 0.16 55)" }}
              >
                Style.
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl mt-1 text-background/80">
                Step with Confidence.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 font-body text-base sm:text-lg text-background/60 leading-relaxed max-w-md"
            >
              Curated premium footwear for every occasion — from everyday
              comfort to statement luxury. Delivered across India.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="font-body font-semibold gap-2 h-12 px-7 text-sm rounded-full shadow-lg"
                style={{
                  background: "oklch(0.72 0.16 55)",
                  color: "oklch(0.1 0 0)",
                }}
                onClick={() => navigate({ to: "/products", search: {} })}
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Button>
              <a
                href={getWhatsAppContactLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full text-sm font-body font-semibold text-white border border-white/20 hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with Us
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12 flex items-center gap-6 border-t border-white/10 pt-8"
            >
              {[
                { value: "10,000+", label: "Happy Customers" },
                { value: "500+", label: "Shoe Styles" },
                { value: "4.9★", label: "Avg. Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-bold text-background">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-background/50 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Delivery Strip ──────────────────────────── */}
      <section className="py-3" style={{ background: "oklch(0.14 0.009 285)" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {[
              {
                icon: <Truck className="w-3.5 h-3.5" />,
                text: "Free Delivery above ₹999",
              },
              {
                icon: <RotateCcw className="w-3.5 h-3.5" />,
                text: "7-Day Easy Returns",
              },
              {
                icon: <Shield className="w-3.5 h-3.5" />,
                text: "100% Authentic Products",
              },
              {
                icon: <Zap className="w-3.5 h-3.5" />,
                text: "Cash on Delivery",
              },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 font-body text-xs font-semibold text-background/70"
              >
                <span style={{ color: "oklch(0.72 0.16 55)" }}>
                  {item.icon}
                </span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ───────────────────────────── */}
      <section
        className="relative overflow-hidden py-16 sm:py-20"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.18 0.03 285) 0%, oklch(0.12 0.015 285) 100%)",
        }}
      >
        {/* Decorative diagonal stripes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, oklch(1 0 0 / 0.02) 0px, oklch(1 0 0 / 0.02) 2px, transparent 2px, transparent 40px)",
          }}
        />
        {/* Gold accent glow */}
        <div
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{ background: "oklch(0.72 0.16 55 / 0.12)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center gap-2 justify-center lg:justify-start mb-4">
                <Badge
                  className="font-body text-xs font-bold uppercase tracking-wider px-3 py-1.5"
                  style={{
                    background: "oklch(0.72 0.16 55)",
                    color: "oklch(0.1 0 0)",
                  }}
                >
                  <Tag className="w-3 h-3 mr-1" />
                  Limited Time Offer
                </Badge>
              </div>
              <h2 className="font-display font-bold leading-tight text-background">
                <span className="block text-4xl sm:text-5xl lg:text-6xl">
                  SEASON SALE
                </span>
                <span
                  className="block text-5xl sm:text-6xl lg:text-7xl italic"
                  style={{ color: "oklch(0.72 0.16 55)" }}
                >
                  Up to 30% OFF
                </span>
              </h2>
              <p className="mt-4 font-body text-background/60 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Use code{" "}
                <span
                  className="font-bold font-display px-2 py-0.5 rounded text-foreground"
                  style={{ background: "oklch(0.72 0.16 55)" }}
                >
                  STEPSTYLE
                </span>{" "}
                for an extra 10% off on your first order
              </p>
            </motion.div>

            {/* Right: countdown + CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col items-center gap-6"
            >
              {/* Countdown */}
              <div
                className="px-8 py-5 rounded-2xl flex flex-col items-center gap-2"
                style={{
                  background: "oklch(1 0 0 / 0.06)",
                  border: "1px solid oklch(1 0 0 / 0.1)",
                }}
              >
                <p className="font-body text-xs text-background/40 uppercase tracking-widest">
                  Offer Ends In
                </p>
                <div style={{ color: "oklch(0.72 0.16 55)" }}>
                  <Countdown />
                </div>
                <p className="font-body text-xs text-background/40">
                  Hours : Minutes : Seconds
                </p>
              </div>

              {/* CTA */}
              <Button
                size="lg"
                className="font-body font-bold gap-2 h-13 px-10 text-sm rounded-full shadow-2xl hover:scale-105 transition-transform"
                style={{
                  background: "oklch(0.72 0.16 55)",
                  color: "oklch(0.1 0 0)",
                }}
                onClick={() => navigate({ to: "/products", search: {} })}
              >
                Shop the Sale
                <ArrowRight className="w-4 h-4" />
              </Button>
              <p className="font-body text-xs text-background/40 text-center">
                *Discount applied at checkout. T&amp;Cs apply.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Category Grid ──────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="flex items-end justify-between mb-10"
          >
            <SectionHeading
              title="Shop by Category"
              subtitle="Browse Collections"
            />
            <Link
              to="/products"
              search={{}}
              className="hidden sm:flex items-center gap-1 font-body text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group"
            >
              All products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORY_LIST.map((cat) => (
              <motion.div key={cat.value} variants={itemVariants}>
                <Link
                  to="/products"
                  search={{ category: cat.value, q: undefined }}
                  className="group flex flex-col items-center gap-3 p-4 rounded-2xl border border-border bg-card hover:border-foreground/20 hover:shadow-product transition-all duration-200"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary ring-2 ring-transparent group-hover:ring-accent/40 transition-all duration-200">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <span className="font-body text-xs font-semibold text-foreground uppercase tracking-wider">
                    {cat.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Featured Products ──────────────────────── */}
      <section className="bg-secondary/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
          >
            <motion.div
              variants={itemVariants}
              className="flex items-end justify-between mb-10"
            >
              <SectionHeading
                title="Featured Picks"
                subtitle="Editor's Choice"
              />
              <Link
                to="/products"
                search={{}}
                className="hidden sm:flex items-center gap-1 font-body text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group"
              >
                View all
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
              {loadingFeatured
                ? ["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
                    <ProductSkeleton key={k} />
                  ))
                : (featuredProducts?.slice(0, 6) ?? []).map(
                    (product, index) => (
                      <ProductCard
                        key={product.id.toString()}
                        product={product}
                        index={index}
                      />
                    ),
                  )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Benefits ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {[
            {
              key: "delivery",
              icon: <Truck className="w-5 h-5" />,
              title: "Free Delivery",
              desc: "On all orders above ₹999. Cash on delivery available.",
            },
            {
              key: "genuine",
              icon: <Shield className="w-5 h-5" />,
              title: "Genuine Products",
              desc: "100% authentic footwear. Quality guaranteed.",
            },
            {
              key: "returns",
              icon: <RotateCcw className="w-5 h-5" />,
              title: "Easy Returns",
              desc: "7-day easy return policy. No questions asked.",
            },
          ].map((benefit) => (
            <motion.div
              key={benefit.key}
              variants={itemVariants}
              className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-foreground/10 hover:shadow-product transition-all duration-200"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-background"
                style={{ background: "oklch(0.15 0.008 285)" }}
              >
                {benefit.icon}
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-foreground tracking-tight">
                  {benefit.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── New Arrivals ───────────────────────────── */}
      <section className="bg-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
          >
            <motion.div
              variants={itemVariants}
              className="flex items-end justify-between mb-10"
            >
              <SectionHeading
                title="New Arrivals"
                subtitle="Just Dropped"
                light
              />
              <Link
                to="/products"
                search={{}}
                className="hidden sm:flex items-center gap-1 font-body text-sm font-semibold text-background/50 hover:text-background transition-colors group"
              >
                View all
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
              {loadingNew || (loadingAll && newArrivals.length === 0)
                ? ["n1", "n2", "n3", "n4", "n5", "n6"].map((k) => (
                    <ProductSkeleton key={k} />
                  ))
                : newArrivals
                    .slice(0, 6)
                    .map((product, index) => (
                      <ProductCard
                        key={product.id.toString()}
                        product={product}
                        index={index}
                      />
                    ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Customer Reviews Teaser ─────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-10">
            <SectionHeading title="What Our Customers Say" subtitle="Reviews" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                name: "Rohit Sharma",
                rating: 5,
                comment:
                  "Absolutely love the quality. The Nike sneakers fit perfectly and arrived within 2 days. Will definitely order again!",
                product: "Nike Air Force 1",
              },
              {
                name: "Priya Patel",
                rating: 5,
                comment:
                  "Amazing collection! Got the heels for my wedding and they were exactly as shown. Great WhatsApp support too.",
                product: "Stiletto Heels",
              },
              {
                name: "Arjun Mehta",
                rating: 4,
                comment:
                  "Genuine products at great prices. The Woodland boots are sturdy and comfortable. Highly recommend StepStyle!",
                product: "Woodland Boots",
              },
            ].map((review) => (
              <motion.div
                key={review.name}
                variants={itemVariants}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-product transition-all duration-200"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4"
                      style={{
                        color: "oklch(0.75 0.17 60)",
                        fill:
                          star <= review.rating
                            ? "oklch(0.75 0.17 60)"
                            : "transparent",
                      }}
                    />
                  ))}
                </div>
                <p className="font-body text-sm text-foreground/80 leading-relaxed mb-4">
                  "{review.comment}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="font-body text-xs text-muted-foreground">
                      {review.product}
                    </p>
                  </div>
                  <span className="font-body text-xs text-muted-foreground">
                    Verified ✓
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── CTA Banner ─────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.72 0.16 55 / 0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span
                className="block h-px w-8 rounded-full"
                style={{ background: "oklch(0.72 0.16 55)" }}
              />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Personal Assistance
              </span>
              <span
                className="block h-px w-8 rounded-full"
                style={{ background: "oklch(0.72 0.16 55)" }}
              />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
              Need Help Choosing?
            </h2>
            <p className="mt-4 font-body text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Our shoe experts are ready to guide you to the perfect pair —
              size, style, and fit. Chat with us directly on WhatsApp.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
              <a
                href={getWhatsAppContactLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full text-sm font-body font-semibold text-white shadow-xl transition-all hover:scale-105 active:scale-95"
                style={{ background: "oklch(0.72 0.185 143)" }}
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <p className="font-body text-xs text-muted-foreground">
                +91 93514 69466 · Replies in under 15 min
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
