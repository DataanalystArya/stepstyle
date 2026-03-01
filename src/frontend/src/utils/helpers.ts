export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

const WHATSAPP_NUMBER = "919351469466";

export function getWhatsAppOrderLink(
  productName: string,
  size: string,
  qty: number,
): string {
  const message = `Hi! I want to order ${productName} in Size ${size} x${qty}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppCartLink(
  items: Array<{ name: string; size: string; quantity: number; price: number }>,
): string {
  if (items.length === 0) return `https://wa.me/${WHATSAPP_NUMBER}`;
  const lines = items.map(
    (item) =>
      `- ${item.name} | Size: ${item.size} | Qty: ${item.quantity} | ₹${item.price.toLocaleString("en-IN")}`,
  );
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const message = `Hi! I'd like to order the following:\n\n${lines.join("\n")}\n\nTotal: ₹${total.toLocaleString("en-IN")}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppContactLink(): string {
  return `https://wa.me/${WHATSAPP_NUMBER}`;
}

// Map product category + name to best-matching generated image
export function getProductImage(product: {
  category: string;
  name: string;
  brand?: string;
}): string {
  const cat = product.category.toLowerCase();
  const name = product.name.toLowerCase();
  const brand = (product.brand ?? "").toLowerCase();

  // === WOMEN ===
  if (cat.includes("women") || cat.includes("woman")) {
    if (name.includes("sandal") || cat.includes("sandal")) {
      return "/assets/generated/shoe-women-sandal-1.dim_600x600.jpg";
    }
    if (name.includes("boot") || name.includes("ankle")) {
      return "/assets/generated/shoe-women-boot-1.dim_600x600.jpg";
    }
    if (
      name.includes("heel") ||
      name.includes("pump") ||
      name.includes("stiletto")
    ) {
      return "/assets/generated/shoe-women-heel-1.dim_600x600.jpg";
    }
    if (
      name.includes("sneaker") ||
      brand.includes("puma") ||
      brand.includes("nike") ||
      brand.includes("adidas")
    ) {
      return "/assets/generated/shoe-women-sneaker-1.dim_600x600.jpg";
    }
    // default women
    return "/assets/generated/shoe-women-sneaker-1.dim_600x600.jpg";
  }

  // === KIDS ===
  if (
    cat.includes("kids") ||
    cat.includes("children") ||
    name.includes("kids") ||
    name.includes("child")
  ) {
    if (
      name.includes("ballet") ||
      name.includes("flat") ||
      name.includes("girl")
    ) {
      return "/assets/generated/shoe-kids-ballet-1.dim_600x600.jpg";
    }
    return "/assets/generated/shoe-kids-sneaker-1.dim_600x600.jpg";
  }

  // === SPORTS ===
  if (cat.includes("sport") || name.includes("sport")) {
    if (name.includes("basketball") || name.includes("court")) {
      return "/assets/generated/shoe-sports-basketball-1.dim_600x600.jpg";
    }
    return "/assets/generated/shoe-sports-run-1.dim_600x600.jpg";
  }

  // === SANDAL (any gender) ===
  if (cat.includes("sandal") || name.includes("sandal")) {
    return "/assets/generated/shoe-women-sandal-1.dim_600x600.jpg";
  }

  // === FORMAL ===
  if (
    cat.includes("formal") ||
    name.includes("formal") ||
    name.includes("oxford") ||
    name.includes("dress") ||
    name.includes("office")
  ) {
    if (name.includes("derby")) {
      return "/assets/generated/shoe-formal-derby-1.dim_600x600.jpg";
    }
    return "/assets/generated/shoe-men-formal-1.dim_600x600.jpg";
  }

  // === CASUAL ===
  if (
    cat.includes("casual") ||
    name.includes("casual") ||
    name.includes("loafer") ||
    name.includes("suede") ||
    name.includes("slip")
  ) {
    return "/assets/generated/shoe-casual-loafer-1.dim_600x600.jpg";
  }

  // === BOOTS ===
  if (
    cat.includes("boot") ||
    name.includes("boot") ||
    name.includes("chelsea") ||
    name.includes("ankle")
  ) {
    if (cat.includes("women") || name.includes("women")) {
      return "/assets/generated/shoe-women-boot-1.dim_600x600.jpg";
    }
    return "/assets/generated/shoe-men-boot-1.dim_600x600.jpg";
  }

  // === MEN SNEAKER / CANVAS ===
  if (cat.includes("men") || cat.includes("man")) {
    if (
      name.includes("canvas") ||
      name.includes("navy") ||
      brand.includes("converse")
    ) {
      return "/assets/generated/shoe-men-canvas-1.dim_600x600.jpg";
    }
    if (name.includes("formal") || name.includes("oxford")) {
      return "/assets/generated/shoe-men-formal-1.dim_600x600.jpg";
    }
    if (name.includes("boot") || name.includes("chelsea")) {
      return "/assets/generated/shoe-men-boot-1.dim_600x600.jpg";
    }
    return "/assets/generated/shoe-men-sneaker-1.dim_600x600.jpg";
  }

  // === RUNNING ===
  if (
    name.includes("running") ||
    name.includes("run") ||
    name.includes("marathon")
  ) {
    return "/assets/generated/shoe-sports-run-1.dim_600x600.jpg";
  }

  // default fallback
  return "/assets/generated/shoe-men-sneaker-1.dim_600x600.jpg";
}

export const CATEGORY_LIST = [
  {
    label: "Men",
    value: "Men",
    icon: "👟",
    image: "/assets/generated/shoe-men-sneaker-1.dim_600x600.jpg",
  },
  {
    label: "Women",
    value: "Women",
    icon: "👠",
    image: "/assets/generated/shoe-women-heel-1.dim_600x600.jpg",
  },
  {
    label: "Kids",
    value: "Kids",
    icon: "🧒",
    image: "/assets/generated/shoe-kids-sneaker-1.dim_600x600.jpg",
  },
  {
    label: "Sports",
    value: "Sports",
    icon: "🏃",
    image: "/assets/generated/shoe-sports-run-1.dim_600x600.jpg",
  },
  {
    label: "Formal",
    value: "Formal",
    icon: "👔",
    image: "/assets/generated/shoe-men-formal-1.dim_600x600.jpg",
  },
  {
    label: "Casual",
    value: "Casual",
    icon: "😎",
    image: "/assets/generated/shoe-casual-loafer-1.dim_600x600.jpg",
  },
];

export const BRAND_LIST = [
  "Nike",
  "Adidas",
  "Puma",
  "Woodland",
  "Bata",
  "Red Tape",
  "Skechers",
  "New Balance",
  "Reebok",
  "Converse",
];

export const SIZE_LIST = ["5", "6", "7", "8", "9", "10", "11", "12"];
