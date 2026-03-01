import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  MessageCircle,
  Package,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { getWhatsAppContactLink } from "../utils/helpers";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >
      <h2 className="font-display text-xl font-bold text-foreground mb-4">
        {title}
      </h2>
      <div className="font-body text-sm text-muted-foreground leading-relaxed space-y-3">
        {children}
      </div>
    </motion.section>
  );
}

const RETURN_STEPS = [
  {
    icon: <MessageCircle className="w-5 h-5" />,
    step: "01",
    title: "Contact Us",
    desc: "WhatsApp us at +91 93514 69466 or email support@stepstyle.in within 7 days of delivery.",
  },
  {
    icon: <Package className="w-5 h-5" />,
    step: "02",
    title: "Pack the Item",
    desc: "Repack the item in its original packaging with all tags and accessories intact.",
  },
  {
    icon: <Truck className="w-5 h-5" />,
    step: "03",
    title: "Schedule Pickup",
    desc: "We'll arrange a free pickup from your doorstep within 2–3 business days.",
  },
  {
    icon: <CheckCircle className="w-5 h-5" />,
    step: "04",
    title: "Refund / Exchange",
    desc: "Once we receive and inspect the item, your refund or exchange will be processed within 5–7 business days.",
  },
];

export default function ReturnsPage() {
  const waLink = getWhatsAppContactLink();

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
          Customer Care
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
          Return Policy
        </h1>
        <p className="mt-4 font-body text-muted-foreground">
          Hassle-free returns within 7 days of delivery.
        </p>
        <div
          className="mt-4 h-1 w-16 rounded-full"
          style={{ background: "oklch(0.72 0.16 55)" }}
        />
      </motion.div>

      {/* Highlight banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-10 p-6 rounded-2xl flex items-center gap-4"
        style={{
          background: "oklch(0.52 0.19 143 / 0.08)",
          border: "1px solid oklch(0.52 0.19 143 / 0.2)",
        }}
      >
        <RotateCcw
          className="w-8 h-8 flex-shrink-0"
          style={{ color: "oklch(0.52 0.19 143)" }}
        />
        <div>
          <p className="font-display text-lg font-bold text-foreground">
            7-Day Easy Returns
          </p>
          <p className="font-body text-sm text-muted-foreground mt-1">
            Not happy with your purchase? Return it within 7 days — no questions
            asked.
          </p>
        </div>
      </motion.div>

      <div className="bg-card border border-border rounded-2xl p-8 space-y-0">
        <Section title="Return Conditions">
          <p>To be eligible for a return, the item must:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Be returned within <strong>7 days</strong> of the delivery date
            </li>
            <li>Be unused, unworn, and in its original condition</li>
            <li>Have all original tags, labels, and packaging intact</li>
            <li>Include the original invoice or proof of purchase</li>
            <li>Not be damaged due to misuse, accidents, or wear and tear</li>
          </ul>
          <p>
            Items marked as <strong>"Final Sale"</strong> or purchased during
            special clearance events are not eligible for return.
          </p>
        </Section>

        <Section title="Non-Returnable Items">
          <ul className="list-disc pl-5 space-y-1">
            <li>Socks, insoles, and other hygiene-sensitive accessories</li>
            <li>Items with visible signs of use or damage</li>
            <li>Items without original packaging or tags</li>
            <li>Custom or made-to-order products</li>
          </ul>
        </Section>

        <Section title="How to Return">
          <p>Follow these simple steps to initiate your return:</p>
        </Section>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-8">
        {RETURN_STEPS.map((step) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-5 flex gap-4"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-background"
              style={{ background: "oklch(0.14 0.009 285)" }}
            >
              {step.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="font-body text-xs font-bold"
                  style={{ color: "oklch(0.72 0.16 55)" }}
                >
                  Step {step.step}
                </span>
              </div>
              <h3 className="font-display text-sm font-bold text-foreground">
                {step.title}
              </h3>
              <p className="font-body text-xs text-muted-foreground mt-1 leading-relaxed">
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl p-8">
        <Section title="Refund Timeline">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Pickup:</strong> Arranged within 2–3 business days of
              return request
            </li>
            <li>
              <strong>Quality Check:</strong> Completed within 2 business days
              of item receipt
            </li>
            <li>
              <strong>Refund:</strong> Processed within 5–7 business days after
              quality check approval
            </li>
          </ul>
          <p>
            Refunds are credited to the original payment method. For
            Cash-on-Delivery orders, refunds are transferred via bank transfer
            or UPI.
          </p>
        </Section>

        <Section title="Exchange Policy">
          <p>
            If you'd like to exchange your item for a different size or style,
            we're happy to help! Exchanges follow the same process as returns.
            Simply mention your preferred exchange item when you contact us.
          </p>
          <p>
            Exchanges are subject to product availability. If the requested
            exchange item is out of stock, a full refund will be issued.
          </p>
        </Section>

        <Section title="Need Help?">
          <p>
            Our team is here to assist you. Reach out to us and we'll resolve
            your concern as quickly as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-body font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "oklch(0.72 0.185 143)" }}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp: +91 93514 69466
            </a>
            <div className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border">
              <ShieldCheck className="w-4 h-4 text-muted-foreground" />
              <span className="font-body text-sm text-muted-foreground">
                support@stepstyle.in
              </span>
            </div>
          </div>
        </Section>
      </div>
    </main>
  );
}
