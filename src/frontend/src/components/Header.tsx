import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Footprints, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function Header() {
  const { totalItems, setIsOpen: setCartOpen } = useCart();
  const { totalWishlistItems, setWishlistOpen } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  const pathname = location.pathname;
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is a stable dependency
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({
        to: "/products",
        search: { q: searchQuery.trim(), category: undefined },
      });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 sticky-header ${
          scrolled ? "header-glass" : "header-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200"
                style={{ background: "oklch(0.14 0.009 285)" }}
              >
                <Footprints className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-[1.15rem] font-bold text-foreground tracking-tight">
                Step
                <span style={{ color: "oklch(0.72 0.16 55)" }}>Style</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-7">
              {[
                { key: "home", to: "/", label: "Home", search: undefined },
                {
                  key: "products",
                  to: "/products",
                  label: "Products",
                  search: {} as { q?: string; category?: string },
                },
                {
                  key: "about",
                  to: "/about",
                  label: "About",
                  search: undefined,
                },
              ].map(({ key, to, label, search }) => {
                const active = isActive(to);
                return (
                  <Link
                    key={key}
                    to={to}
                    {...(search !== undefined ? { search } : {})}
                    className={`font-body text-sm font-medium transition-colors duration-200 link-hover-underline ${
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    style={active ? { color: "oklch(0.14 0.009 285)" } : {}}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex text-muted-foreground hover:text-foreground"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search"
              >
                <Search className="w-[18px] h-[18px]" />
              </Button>

              {/* Wishlist */}
              <Button
                variant="ghost"
                size="icon"
                className="relative text-muted-foreground hover:text-foreground"
                onClick={() => setWishlistOpen(true)}
                aria-label={`Wishlist (${totalWishlistItems} items)`}
              >
                <Heart className="w-[18px] h-[18px]" />
                <AnimatePresence>
                  {totalWishlistItems > 0 && (
                    <motion.span
                      key="wishlist-badge"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center leading-none text-white"
                      style={{ background: "oklch(0.6 0.22 25)" }}
                    >
                      {totalWishlistItems > 99 ? "99+" : totalWishlistItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="relative text-muted-foreground hover:text-foreground"
                onClick={() => setCartOpen(true)}
                aria-label={`Cart (${totalItems} items)`}
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      key="badge"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center leading-none text-white"
                      style={{ background: "oklch(0.72 0.16 55)" }}
                    >
                      {totalItems > 99 ? "99+" : totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-muted-foreground hover:text-foreground"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden hidden md:block"
              >
                <form onSubmit={handleSearch} className="pb-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <Input
                      autoFocus
                      placeholder="Search for shoes…"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 rounded-xl border-border/60 bg-secondary/50 focus:bg-card"
                    />
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden md:hidden bg-background/95 backdrop-blur-md border-t border-border"
            >
              <div className="px-4 py-3 space-y-0.5">
                {[
                  { to: "/", label: "Home" },
                  { to: "/products", label: "Products" },
                  { to: "/about", label: "About" },
                ].map(({ to, label }) => {
                  const active = isActive(to);
                  return (
                    <div key={to}>
                      {to === "/products" ? (
                        <Link
                          to="/products"
                          search={{}}
                          className={`block px-3 py-2.5 rounded-lg font-body text-sm font-medium transition-colors ${
                            active
                              ? "text-foreground bg-secondary"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                          }`}
                        >
                          {label}
                        </Link>
                      ) : (
                        <Link
                          to={to}
                          className={`block px-3 py-2.5 rounded-lg font-body text-sm font-medium transition-colors ${
                            active
                              ? "text-foreground bg-secondary"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                          }`}
                        >
                          {label}
                        </Link>
                      )}
                    </div>
                  );
                })}
                <form onSubmit={handleSearch} className="pt-2 pb-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <Input
                      placeholder="Search shoes…"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 rounded-xl"
                    />
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16" />
    </>
  );
}
