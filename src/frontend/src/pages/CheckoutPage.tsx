import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  MessageCircle,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import {
  formatPrice,
  getProductImage,
  getWhatsAppCartLink,
} from "../utils/helpers";

interface CustomerForm {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const INDIA_STATES = [
  "Andhra Pradesh",
  "Bihar",
  "Delhi",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
  "Other",
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState<CustomerForm>({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [errors, setErrors] = useState<Partial<CustomerForm>>({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const deliveryFee = totalPrice >= 999 ? 0 : 99;
  const finalTotal = totalPrice + deliveryFee;

  const update = (field: keyof CustomerForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<CustomerForm> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (
      !form.phone.trim() ||
      !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))
    )
      newErrors.phone = "Valid 10-digit mobile number required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode))
      newErrors.pincode = "Valid 6-digit pincode required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildWhatsAppMessage = () => {
    const itemLines = items.map(
      (item) =>
        `• ${item.product.name} | Size: ${item.size} | Qty: ${item.quantity} | ${formatPrice(item.product.price * item.quantity)}`,
    );
    const message = [
      "🛒 *New Order from StepStyle*",
      "",
      "*Customer Details:*",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Address: ${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
      "",
      "*Order Items:*",
      ...itemLines,
      "",
      `Subtotal: ${formatPrice(totalPrice)}`,
      `Delivery: ${deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}`,
      `*Total: ${formatPrice(finalTotal)}*`,
    ]
      .filter(Boolean)
      .join("\n");

    const WHATSAPP_NUMBER = "919351469466";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handlePlaceOrder = () => {
    if (!validate()) {
      toast.error("Please fill in all required fields correctly");
      return;
    }
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    const waLink = buildWhatsAppMessage();
    window.open(waLink, "_blank");
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{ background: "oklch(0.52 0.19 143 / 0.15)" }}
          >
            <CheckCircle
              className="w-12 h-12"
              style={{ color: "oklch(0.52 0.19 143)" }}
            />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Order Sent!
          </h1>
          <p className="font-body text-muted-foreground max-w-sm leading-relaxed">
            Your order details have been sent via WhatsApp. Our team will
            confirm your order and delivery timeline shortly.
          </p>
          <div className="flex gap-3 mt-2">
            <Button
              onClick={() => navigate({ to: "/products", search: {} })}
              style={{ background: "oklch(0.14 0.009 285)", color: "white" }}
              className="font-body"
            >
              Continue Shopping
            </Button>
            <Link to="/">
              <Button variant="outline" className="font-body">
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-24 text-center">
        <div className="flex flex-col items-center gap-6">
          <ShoppingBag className="w-16 h-16 text-muted-foreground" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Your cart is empty
          </h1>
          <p className="font-body text-muted-foreground">
            Add some shoes before checking out.
          </p>
          <Button
            onClick={() => navigate({ to: "/products", search: {} })}
            style={{ background: "oklch(0.14 0.009 285)", color: "white" }}
            className="font-body"
          >
            Browse Products
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-8 font-body text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">Checkout</span>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
          Checkout
        </h1>

        {/* Trust badges */}
        <div className="flex flex-wrap gap-4 mt-4">
          {[
            {
              icon: <ShieldCheck className="w-4 h-4" />,
              text: "Secure Checkout",
            },
            {
              icon: <Truck className="w-4 h-4" />,
              text: "Free Delivery above ₹999",
            },
            {
              icon: <RotateCcw className="w-4 h-4" />,
              text: "7-Day Easy Returns",
            },
            { icon: <Package className="w-4 h-4" />, text: "COD Available" },
          ].map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 font-body text-xs text-muted-foreground"
            >
              <span style={{ color: "oklch(0.52 0.19 143)" }}>
                {badge.icon}
              </span>
              {badge.text}
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-10">
        {/* Left: Customer Form */}
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-6">
              Delivery Details
            </h2>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <Label
                  htmlFor="name"
                  className="font-body text-sm font-medium mb-1.5 block"
                >
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="e.g. Rahul Sharma"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={`font-body ${errors.name ? "border-destructive" : ""}`}
                />
                {errors.name && (
                  <p className="mt-1 font-body text-xs text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <Label
                  htmlFor="phone"
                  className="font-body text-sm font-medium mb-1.5 block"
                >
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={`font-body ${errors.phone ? "border-destructive" : ""}`}
                />
                {errors.phone && (
                  <p className="mt-1 font-body text-xs text-destructive">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Email (optional) */}
              <div>
                <Label
                  htmlFor="email"
                  className="font-body text-sm font-medium mb-1.5 block"
                >
                  Email{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="font-body"
                />
              </div>

              {/* Address */}
              <div>
                <Label
                  htmlFor="address"
                  className="font-body text-sm font-medium mb-1.5 block"
                >
                  Address Line 1 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="address"
                  placeholder="House No., Street, Area"
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  className={`font-body ${errors.address ? "border-destructive" : ""}`}
                />
                {errors.address && (
                  <p className="mt-1 font-body text-xs text-destructive">
                    {errors.address}
                  </p>
                )}
              </div>

              {/* City + State */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="city"
                    className="font-body text-sm font-medium mb-1.5 block"
                  >
                    City <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="city"
                    placeholder="e.g. Mumbai"
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    className={`font-body ${errors.city ? "border-destructive" : ""}`}
                  />
                  {errors.city && (
                    <p className="mt-1 font-body text-xs text-destructive">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div>
                  <Label
                    htmlFor="state"
                    className="font-body text-sm font-medium mb-1.5 block"
                  >
                    State <span className="text-destructive">*</span>
                  </Label>
                  <select
                    id="state"
                    value={form.state}
                    onChange={(e) => update("state", e.target.value)}
                    className={`w-full h-10 px-3 rounded-md border bg-background font-body text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring ${
                      errors.state ? "border-destructive" : "border-input"
                    }`}
                  >
                    <option value="">Select state</option>
                    {INDIA_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="mt-1 font-body text-xs text-destructive">
                      {errors.state}
                    </p>
                  )}
                </div>
              </div>

              {/* Pincode */}
              <div>
                <Label
                  htmlFor="pincode"
                  className="font-body text-sm font-medium mb-1.5 block"
                >
                  Pincode <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="pincode"
                  placeholder="6-digit pincode"
                  value={form.pincode}
                  onChange={(e) => update("pincode", e.target.value)}
                  maxLength={6}
                  className={`font-body ${errors.pincode ? "border-destructive" : ""}`}
                />
                {errors.pincode && (
                  <p className="mt-1 font-body text-xs text-destructive">
                    {errors.pincode}
                  </p>
                )}
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={() => navigate({ to: "/products", search: {} })}
            className="font-body text-sm gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Button>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 bg-card rounded-2xl border border-border p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Order Summary ({items.length}{" "}
              {items.length === 1 ? "item" : "items"})
            </h2>

            {/* Items */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-3"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                    <img
                      src={getProductImage(item.product)}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-semibold text-foreground line-clamp-1">
                      {item.product.name}
                    </p>
                    <p className="font-body text-xs text-muted-foreground mt-0.5">
                      Size: {item.size} · Qty: {item.quantity}
                    </p>
                    <p className="font-display text-sm font-bold text-foreground mt-1">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            {/* Totals */}
            <div className="space-y-2">
              <div className="flex justify-between font-body text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between font-body text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span
                  className={
                    deliveryFee === 0 ? "font-semibold" : "font-medium"
                  }
                  style={
                    deliveryFee === 0
                      ? { color: "oklch(0.52 0.19 143)" }
                      : undefined
                  }
                >
                  {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
                </span>
              </div>
              {deliveryFee > 0 && (
                <p className="font-body text-xs text-muted-foreground">
                  Add ₹{(999 - totalPrice).toLocaleString("en-IN")} more for
                  free delivery
                </p>
              )}
            </div>

            <Separator />

            <div className="flex justify-between">
              <span className="font-display text-base font-bold text-foreground">
                Total
              </span>
              <span className="font-display text-xl font-bold text-foreground">
                {formatPrice(finalTotal)}
              </span>
            </div>

            {/* Place Order */}
            <Button
              size="lg"
              className="w-full font-body font-bold gap-2 h-12 text-white"
              style={{ background: "oklch(0.72 0.185 143)" }}
              onClick={handlePlaceOrder}
            >
              <MessageCircle className="w-5 h-5" />
              Place Order via WhatsApp
            </Button>

            <p className="font-body text-xs text-center text-muted-foreground">
              By placing your order, you agree to our{" "}
              <Link to="/privacy" className="underline hover:text-foreground">
                Privacy Policy
              </Link>{" "}
              &amp;{" "}
              <Link to="/returns" className="underline hover:text-foreground">
                Return Policy
              </Link>
            </p>

            {/* Secure badge */}
            <div className="flex items-center justify-center gap-2 py-2 rounded-xl bg-secondary/50">
              <ShieldCheck
                className="w-4 h-4"
                style={{ color: "oklch(0.52 0.19 143)" }}
              />
              <span className="font-body text-xs text-muted-foreground font-semibold">
                100% Secure &amp; Trusted Checkout
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
