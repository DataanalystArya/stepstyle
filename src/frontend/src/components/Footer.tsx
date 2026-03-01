import { Link } from "@tanstack/react-router";
import { Footprints, Mail, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppContactLink } from "../utils/helpers";

export default function Footer() {
  const year = new Date().getFullYear();
  const waLink = getWhatsAppContactLink();

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
                <Footprints className="w-5 h-5 text-foreground" />
              </div>
              <span className="font-display text-xl font-bold text-background">
                Step<span className="text-accent">Style</span>
              </span>
            </div>
            <p className="font-body text-sm text-background/60 leading-relaxed max-w-xs">
              Walk in Style, Step with Confidence. Premium footwear for every
              occasion — curated for the discerning Indian customer.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xs font-semibold text-background/80 uppercase tracking-widest mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/"
                  className="font-body text-sm text-background/60 hover:text-accent transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{}}
                  className="font-body text-sm text-background/60 hover:text-accent transition-colors duration-200"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="font-body text-sm text-background/60 hover:text-accent transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/checkout"
                  className="font-body text-sm text-background/60 hover:text-accent transition-colors duration-200"
                >
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-display text-xs font-semibold text-background/80 uppercase tracking-widest mb-4">
              Policies
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/privacy"
                  className="font-body text-sm text-background/60 hover:text-accent transition-colors duration-200"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="font-body text-sm text-background/60 hover:text-accent transition-colors duration-200"
                >
                  Return Policy
                </Link>
              </li>
              <li>
                <span className="font-body text-sm text-background/60">
                  Terms of Service
                </span>
              </li>
              <li>
                <span className="font-body text-sm text-background/60">
                  Shipping Policy
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xs font-semibold text-background/80 uppercase tracking-widest mb-4">
              Contact Us
            </h3>
            <div className="space-y-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-full bg-[oklch(0.72_0.185_143)] flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <p className="font-body text-xs text-background/50">
                    WhatsApp
                  </p>
                  <p className="font-body text-sm font-medium text-background group-hover:text-accent transition-colors">
                    +91 93514 69466
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-3.5 h-3.5 text-background/60" />
                </div>
                <div>
                  <p className="font-body text-xs text-background/50">
                    Call us
                  </p>
                  <p className="font-body text-sm font-medium text-background">
                    +91 93514 69466
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-3.5 h-3.5 text-background/60" />
                </div>
                <div>
                  <p className="font-body text-xs text-background/50">Email</p>
                  <p className="font-body text-sm font-medium text-background">
                    support@stepstyle.in
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-background/40">
            © {year} StepStyle. All rights reserved.
          </p>
          <p className="font-body text-xs text-background/40">
            Premium Footwear Delivered Across India
          </p>
        </div>
      </div>
    </footer>
  );
}
