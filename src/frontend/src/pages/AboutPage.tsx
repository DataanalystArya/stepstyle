import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { getWhatsAppContactLink } from "../utils/helpers";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function AboutPage() {
  const waLink = getWhatsAppContactLink();

  return (
    <main>
      {/* Hero */}
      <section className="bg-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl sm:text-6xl font-bold text-background"
            >
              About <span className="text-accent">StepStyle</span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mt-5 font-body text-lg text-background/70 leading-relaxed"
            >
              Your trusted destination for premium footwear in India. We curate
              the finest shoes for every occasion and every personality.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-5">
              Crafting Your Perfect Step
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                StepStyle was born from a passion for footwear and a belief that
                the right pair of shoes can transform how you feel and how you
                present yourself to the world. We've spent years curating only
                the finest designs — from luxury formals to everyday sneakers.
              </p>
              <p>
                Our collection spans every need: polished Oxfords for boardroom
                confidence, cushioned sneakers for active days, elegant heels
                for special occasions, and comfortable casuals for weekend
                adventures.
              </p>
              <p>
                We believe great shoes should be accessible. That's why we offer
                competitive pricing, easy WhatsApp ordering, free delivery above
                ₹999, and hassle-free returns — because your comfort starts
                before you even put the shoes on.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              {
                img: "/assets/generated/shoe-formal-1.dim_600x600.jpg",
                label: "Formal",
              },
              {
                img: "/assets/generated/shoe-heel-1.dim_600x600.jpg",
                label: "Women",
              },
              {
                img: "/assets/generated/shoe-sneaker-1.dim_600x600.jpg",
                label: "Men",
              },
              {
                img: "/assets/generated/shoe-casual-1.dim_600x600.jpg",
                label: "Casual",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="aspect-square rounded-xl overflow-hidden relative group"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-background/80 backdrop-blur-sm rounded-lg py-1 px-2 text-center">
                  <span className="font-body text-xs font-semibold text-foreground">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2
              variants={itemVariants}
              className="font-display text-3xl font-bold text-foreground text-center mb-10"
            >
              Why Choose StepStyle?
            </motion.h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Star className="w-6 h-6" />,
                  title: "Curated Quality",
                  desc: "Every shoe in our collection is personally verified for quality, comfort, and craftsmanship.",
                },
                {
                  icon: <Shield className="w-6 h-6" />,
                  title: "100% Authentic",
                  desc: "We source directly from trusted manufacturers and brands. No counterfeits, ever.",
                },
                {
                  icon: <Truck className="w-6 h-6" />,
                  title: "Fast Delivery",
                  desc: "Free delivery on orders above ₹999. Express shipping available across India.",
                },
                {
                  icon: <MessageCircle className="w-6 h-6" />,
                  title: "WhatsApp Support",
                  desc: "Order, track, and resolve any issues directly on WhatsApp. We respond within minutes.",
                },
                {
                  icon: <Phone className="w-6 h-6" />,
                  title: "Personal Service",
                  desc: "Get personalised size guidance and style recommendations from our shoe experts.",
                },
                {
                  icon: <MapPin className="w-6 h-6" />,
                  title: "Pan-India Shipping",
                  desc: "We deliver to every corner of India, from metros to smaller towns.",
                },
              ].map((val) => (
                <motion.div
                  key={val.title}
                  variants={itemVariants}
                  className="bg-card rounded-xl p-6 border border-border"
                >
                  <div className="w-12 h-12 rounded-xl bg-foreground text-background flex items-center justify-center mb-4">
                    {val.icon}
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground mb-2">
                    {val.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-foreground rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-accent/10" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-accent/5" />

            <div
              className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: "oklch(0.72 0.185 143)" }}
            >
              <MessageCircle className="w-8 h-8 text-white" />
            </div>

            <h2 className="relative z-10 font-display text-3xl font-bold text-background mb-3">
              Get in Touch
            </h2>
            <p className="relative z-10 font-body text-background/70 mb-2">
              WhatsApp us for orders, queries & recommendations
            </p>
            <p className="relative z-10 font-display text-2xl font-bold text-accent mb-6">
              +91 93514 69466
            </p>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-body font-semibold text-white shadow-xl transition-all hover:opacity-90"
              style={{ background: "oklch(0.72 0.185 143)" }}
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>

            <div className="relative z-10 mt-8 pt-6 border-t border-background/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div>
                <p className="font-body text-xs text-background/40 uppercase tracking-widest mb-1">
                  Response Time
                </p>
                <p className="font-body text-sm text-background/80">
                  Within 15 minutes
                </p>
              </div>
              <div>
                <p className="font-body text-xs text-background/40 uppercase tracking-widest mb-1">
                  Store Hours
                </p>
                <p className="font-body text-sm text-background/80">
                  <Clock className="w-3 h-3 inline mr-1" />9 AM – 9 PM Daily
                </p>
              </div>
              <div>
                <p className="font-body text-xs text-background/40 uppercase tracking-widest mb-1">
                  Location
                </p>
                <p className="font-body text-sm text-background/80">
                  Pan-India Delivery
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
