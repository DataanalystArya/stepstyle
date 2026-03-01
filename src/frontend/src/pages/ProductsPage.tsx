import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "../backend.d.ts";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { useGetAllProducts, useGetBrands } from "../hooks/useQueries";
import { BRAND_LIST, CATEGORY_LIST, SIZE_LIST } from "../utils/helpers";

const PRICE_RANGES = [
  { label: "Under ₹999", min: 0, max: 999 },
  { label: "₹999 – ₹2,999", min: 999, max: 2999 },
  { label: "₹2,999 – ₹5,999", min: 2999, max: 5999 },
  { label: "Above ₹5,999", min: 5999, max: Number.POSITIVE_INFINITY },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
  { value: "rating-desc", label: "Rating: High to Low" },
];

interface ProductSearchParams {
  q?: string;
  category?: string;
}

export default function ProductsPage() {
  const searchParams = useSearch({ from: "/products" }) as ProductSearchParams;
  const navigate = useNavigate();
  const { data: allProducts, isLoading } = useGetAllProducts();
  const { data: backendBrands } = useGetBrands();

  const [searchQuery, setSearchQuery] = useState(searchParams.q ?? "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.category ? [searchParams.category] : [],
  );
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(
    null,
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("featured");
  const [filterOpen, setFilterOpen] = useState(false);

  // Sync search/category from URL
  useEffect(() => {
    setSearchQuery(searchParams.q ?? "");
  }, [searchParams.q]);

  useEffect(() => {
    if (searchParams.category) {
      setSelectedCategories([searchParams.category]);
    }
  }, [searchParams.category]);

  // Build brand list from backend or fallback
  const brandList = useMemo(() => {
    if (backendBrands && backendBrands.length > 0) return backendBrands;
    return BRAND_LIST;
  }, [backendBrands]);

  const filteredProducts = useMemo((): Product[] => {
    if (!allProducts) return [];
    let result = [...allProducts];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q),
      );
    }

    // Category
    if (selectedCategories.length > 0) {
      result = result.filter((p) =>
        selectedCategories.some(
          (cat) => p.category.toLowerCase() === cat.toLowerCase(),
        ),
      );
    }

    // Price
    if (selectedPriceRange !== null) {
      const range = PRICE_RANGES[selectedPriceRange];
      result = result.filter(
        (p) => p.price >= range.min && p.price <= range.max,
      );
    }

    // Size
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        selectedSizes.some((s) => p.sizes.includes(s)),
      );
    }

    // Brand
    if (selectedBrands.length > 0) {
      result = result.filter((p) =>
        selectedBrands.some((b) => p.brand.toLowerCase() === b.toLowerCase()),
      );
    }

    // Rating
    if (minRating !== null) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default: // "featured"
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [
    allProducts,
    searchQuery,
    selectedCategories,
    selectedPriceRange,
    selectedSizes,
    selectedBrands,
    minRating,
    sortBy,
  ]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRange(null);
    setSelectedSizes([]);
    setSelectedBrands([]);
    setMinRating(null);
    setSearchQuery("");
    setSortBy("featured");
    navigate({ to: "/products", search: {} });
  };

  const activeFilterCount =
    selectedCategories.length +
    (selectedPriceRange !== null ? 1 : 0) +
    selectedSizes.length +
    selectedBrands.length +
    (minRating !== null ? 1 : 0);

  const hasFilters = activeFilterCount > 0 || searchQuery.trim();
  const categories = CATEGORY_LIST.map((c) => c.value);

  const FilterContent = () => (
    <div className="space-y-7">
      {/* Categories */}
      <div>
        <h3 className="font-display text-xs font-semibold text-foreground uppercase tracking-widest mb-3">
          Category
        </h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <div key={cat} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${cat}`}
                checked={selectedCategories.includes(cat)}
                onCheckedChange={() => toggleCategory(cat)}
              />
              <Label
                htmlFor={`cat-${cat}`}
                className="font-body text-sm cursor-pointer"
              >
                {cat}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-display text-xs font-semibold text-foreground uppercase tracking-widest mb-3">
          Price Range
        </h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range, i) => (
            <div key={range.label} className="flex items-center gap-2">
              <Checkbox
                id={`price-${i}`}
                checked={selectedPriceRange === i}
                onCheckedChange={() =>
                  setSelectedPriceRange(selectedPriceRange === i ? null : i)
                }
              />
              <Label
                htmlFor={`price-${i}`}
                className="font-body text-sm cursor-pointer"
              >
                {range.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="font-display text-xs font-semibold text-foreground uppercase tracking-widest mb-3">
          Size (UK)
        </h3>
        <div className="flex flex-wrap gap-2">
          {SIZE_LIST.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleSize(size)}
              className={`w-10 h-10 rounded-lg border text-xs font-body font-semibold transition-all duration-150 ${
                selectedSizes.includes(size)
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-foreground hover:border-foreground/60"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-display text-xs font-semibold text-foreground uppercase tracking-widest mb-3">
          Brand
        </h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {brandList.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
              />
              <Label
                htmlFor={`brand-${brand}`}
                className="font-body text-sm cursor-pointer"
              >
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-display text-xs font-semibold text-foreground uppercase tracking-widest mb-3">
          Customer Rating
        </h3>
        <div className="space-y-2">
          {[
            { label: "4★ & above", value: 4 },
            { label: "3★ & above", value: 3 },
            { label: "All Ratings", value: null },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setMinRating(opt.value)}
              className={`flex items-center gap-2 w-full text-left px-2 py-1.5 rounded-lg text-sm font-body transition-colors ${
                minRating === opt.value
                  ? "bg-secondary font-semibold text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              <Star
                className="w-3.5 h-3.5"
                style={{
                  color: "oklch(0.75 0.17 60)",
                  fill: "oklch(0.75 0.17 60)",
                }}
              />
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="w-full font-body"
        >
          <X className="w-3 h-3 mr-1" />
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
          All Shoes
        </h1>
        <p className="mt-1 font-body text-muted-foreground">
          {isLoading
            ? "Loading..."
            : `${filteredProducts.length} products found`}
        </p>
      </motion.div>

      {/* Search + Sort + Filter bar */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, brand, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 font-body"
          />
        </div>

        {/* Sort */}
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-52 font-body text-sm">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                className="font-body text-sm"
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Mobile filter trigger */}
        <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:hidden font-body gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <Badge className="ml-1 h-4 px-1.5 text-[10px] bg-foreground text-background">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="font-display">Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active filter chips */}
      {(selectedCategories.length > 0 ||
        selectedPriceRange !== null ||
        selectedSizes.length > 0 ||
        selectedBrands.length > 0 ||
        minRating !== null) && (
        <div className="flex flex-wrap gap-2 mb-5">
          {selectedCategories.map((cat) => (
            <Badge
              key={cat}
              variant="secondary"
              className="font-body text-xs gap-1 pr-1"
            >
              {cat}
              <button
                type="button"
                onClick={() => toggleCategory(cat)}
                className="ml-1 hover:text-destructive"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {selectedPriceRange !== null && (
            <Badge variant="secondary" className="font-body text-xs gap-1 pr-1">
              {PRICE_RANGES[selectedPriceRange].label}
              <button
                type="button"
                onClick={() => setSelectedPriceRange(null)}
                className="ml-1 hover:text-destructive"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          {selectedSizes.map((size) => (
            <Badge
              key={size}
              variant="secondary"
              className="font-body text-xs gap-1 pr-1"
            >
              UK {size}
              <button
                type="button"
                onClick={() => toggleSize(size)}
                className="ml-1 hover:text-destructive"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {selectedBrands.map((brand) => (
            <Badge
              key={brand}
              variant="secondary"
              className="font-body text-xs gap-1 pr-1"
            >
              {brand}
              <button
                type="button"
                onClick={() => toggleBrand(brand)}
                className="ml-1 hover:text-destructive"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {minRating !== null && (
            <Badge variant="secondary" className="font-body text-xs gap-1 pr-1">
              {minRating}★ & above
              <button
                type="button"
                onClick={() => setMinRating(null)}
                className="ml-1 hover:text-destructive"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </div>
      )}

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <div className="sticky top-24 bg-card rounded-xl border border-border p-5">
            <h2 className="font-display text-base font-semibold text-foreground mb-5">
              Filters
            </h2>
            <FilterContent />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"].map((k) => (
                <ProductSkeleton key={k} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="text-6xl">👟</div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                No shoes found
              </h3>
              <p className="font-body text-sm text-muted-foreground text-center max-w-xs">
                Try adjusting your search or removing some filters to see more
                results.
              </p>
              {hasFilters && (
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="font-body"
                >
                  Clear all filters
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
