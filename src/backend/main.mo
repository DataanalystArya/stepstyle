import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Float "mo:core/Float";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";



actor {
  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    brand : Text;
    sizes : [Text];
    inStock : Bool;
    featured : Bool;
    rating : Float;
    reviewCount : Nat;
    discount : Nat;
    isNew : Bool;
  };

  public type StoreInfo = {
    name : Text;
    tagline : Text;
    whatsapp : Text;
  };

  let products : [Product] = [
    {
      id = 1;
      name = "Nike Air Max 270";
      description = "Men's running shoes with lightweight cushioning and breathability.";
      price = 7999.0;
      category = "Men";
      brand = "Nike";
      sizes = ["6", "7", "8", "9", "10", "11"];
      inStock = true;
      featured = true;
      rating = 4.7;
      reviewCount = 1500;
      discount = 15;
      isNew = true;
    },
    {
      id = 2;
      name = "Adidas Ultraboost";
      description = "High-performance running shoes for both men and women.";
      price = 8999.0;
      category = "Sports";
      brand = "Adidas";
      sizes = ["6", "7", "8", "9", "10", "11"];
      inStock = true;
      featured = true;
      rating = 4.8;
      reviewCount = 1800;
      discount = 20;
      isNew = false;
    },
    {
      id = 3;
      name = "Puma Ignite Flash";
      description = "Women's casual sneakers with modern style and comfort.";
      price = 3699.0;
      category = "Women";
      brand = "Puma";
      sizes = ["5", "6", "7", "8", "9"];
      inStock = true;
      featured = false;
      rating = 4.3;
      reviewCount = 900;
      discount = 10;
      isNew = true;
    },
    {
      id = 4;
      name = "Bata Formal Slip-Ons";
      description = "Classic black formal shoes for men, perfect for the office.";
      price = 2499.0;
      category = "Formal";
      brand = "Bata";
      sizes = ["6", "7", "8", "9", "10"];
      inStock = true;
      featured = false;
      rating = 4.1;
      reviewCount = 600;
      discount = 5;
      isNew = false;
    },
    {
      id = 5;
      name = "Woodland Leather Boots";
      description = "Premium leather boots for men, durable and stylish.";
      price = 5999.0;
      category = "Men";
      brand = "Woodland";
      sizes = ["7", "8", "9", "10", "11"];
      inStock = true;
      featured = true;
      rating = 4.6;
      reviewCount = 700;
      discount = 12;
      isNew = false;
    },
    {
      id = 6;
      name = "Red Tape Derby Shoes";
      description = "Sophisticated men's formal footwear for all occasions.";
      price = 4499.0;
      category = "Formal";
      brand = "Red Tape";
      sizes = ["6", "7", "8", "9", "10"];
      inStock = true;
      featured = false;
      rating = 4.5;
      reviewCount = 320;
      discount = 10;
      isNew = true;
    },
    {
      id = 7;
      name = "Reebok Floatride Run";
      description = "Lightweight running shoes for sports enthusiasts.";
      price = 6999.0;
      category = "Sports";
      brand = "Reebok";
      sizes = ["5", "6", "7", "8", "9", "10"];
      inStock = false;
      featured = true;
      rating = 4.7;
      reviewCount = 630;
      discount = 22;
      isNew = false;
    },
    {
      id = 8;
      name = "Metro Women's Heels";
      description = "Elegant high heels with sophisticated design.";
      price = 3299.0;
      category = "Women";
      brand = "Metro";
      sizes = ["5", "6", "7", "8"];
      inStock = true;
      featured = true;
      rating = 4.4;
      reviewCount = 360;
      discount = 8;
      isNew = true;
    },
    {
      id = 9;
      name = "Nike Kids Revolution 5";
      description = "Lightweight, breathable sports shoes for kids.";
      price = 2999.0;
      category = "Kids";
      brand = "Nike";
      sizes = ["3", "4", "5", "6"];
      inStock = true;
      featured = false;
      rating = 4.9;
      reviewCount = 2050;
      discount = 25;
      isNew = true;
    },
    {
      id = 10;
      name = "Puma Carina Casual";
      description = "Trendy casual sneakers for women, versatile and comfortable.";
      price = 3799.0;
      category = "Casual";
      brand = "Puma";
      sizes = ["5", "6", "7", "8", "9"];
      inStock = true;
      featured = true;
      rating = 4.6;
      reviewCount = 890;
      discount = 13;
      isNew = false;
    },
    {
      id = 11;
      name = "Khadim's Comfort Sandals";
      description = "Durable and comfortable sandals for daily wear.";
      price = 999.0;
      category = "Men";
      brand = "Khadim";
      sizes = ["6", "7", "8", "9"];
      inStock = true;
      featured = false;
      rating = 4.4;
      reviewCount = 440;
      discount = 0;
      isNew = false;
    },
    {
      id = 12;
      name = "Women`s Liberty Ballet Flats";
      description = "Stylish and comfortable women`s flats in assorted colors.";
      price = 1999.0;
      category = "Women";
      brand = "Liberty";
      sizes = ["5", "6", "7", "8"];
      inStock = true;
      featured = false;
      rating = 4.3;
      reviewCount = 150;
      discount = 7;
      isNew = true;
    },
    {
      id = 13;
      name = "Adidas Kids Altaswim";
      description = "Perfect for kids, easy to wear sports sandals.";
      price = 1999.0;
      category = "Kids";
      brand = "Adidas";
      sizes = ["3", "4", "5", "6"];
      inStock = true;
      featured = false;
      rating = 4.7;
      reviewCount = 360;
      discount = 29;
      isNew = false;
    },
    {
      id = 14;
      name = "Bata Men`s Casual Loafers";
      description = "Classic casual shoes in traditional loafer style.";
      price = 1199.0;
      category = "Casual";
      brand = "Bata";
      sizes = ["7", "8", "9"];
      inStock = false;
      featured = false;
      rating = 3.8;
      reviewCount = 80;
      discount = 5;
      isNew = true;
    },
    {
      id = 15;
      name = "Woodland Trekking Boots";
      description = "Rugged boots designed for tough outdoor adventures.";
      price = 8999.0;
      category = "Men";
      brand = "Woodland";
      sizes = ["8", "9", "10", "11"];
      inStock = true;
      featured = false;
      rating = 4.9;
      reviewCount = 1070;
      discount = 30;
      isNew = false;
    },
    {
      id = 16;
      name = "Nike Free RN Flyknit";
      description = "Men's ultra-flexible, lightweight running shoes.";
      price = 7299.0;
      category = "Men";
      brand = "Nike";
      sizes = ["7", "8", "9", "10"];
      inStock = true;
      featured = true;
      rating = 4.7;
      reviewCount = 1120;
      discount = 22;
      isNew = true;
    },
    {
      id = 17;
      name = "Adidas Cloudfoam Slip-Ons";
      description = "Comfortable, versatile slip-on sports shoes for women.";
      price = 4999.0;
      category = "Women";
      brand = "Adidas";
      sizes = ["6", "7", "8"];
      inStock = true;
      featured = true;
      rating = 4.3;
      reviewCount = 320;
      discount = 13;
      isNew = false;
    },
    {
      id = 18;
      name = "Reebok Kids Crossfit";
      description = "High-performance training and running shoes for kids.";
      price = 3499.0;
      category = "Kids";
      brand = "Reebok";
      sizes = ["4", "5", "6"];
      inStock = true;
      featured = false;
      rating = 4.8;
      reviewCount = 500;
      discount = 19;
      isNew = true;
    },
    {
      id = 19;
      name = "Liberty Women`s Sandal Heels";
      description = "Elegant and versatile heels for everyday wear.";
      price = 2699.0;
      category = "Women";
      brand = "Liberty";
      sizes = ["5", "6", "7", "8"];
      inStock = true;
      featured = false;
      rating = 4.6;
      reviewCount = 490;
      discount = 6;
      isNew = true;
    },
    {
      id = 20;
      name = "Metro Men's Casual Slip-Ons";
      description = "Trendy and comfortable men's slip-on casual shoes.";
      price = 2399.0;
      category = "Casual";
      brand = "Metro";
      sizes = ["7", "8", "9"];
      inStock = false;
      featured = false;
      rating = 3.9;
      reviewCount = 110;
      discount = 0;
      isNew = false;
    },
    {
      id = 21;
      name = "Khadim's Women`s Walkers";
      description = "Affordable and comfortable daily wear walking shoes.";
      price = 1199.0;
      category = "Women";
      brand = "Khadim";
      sizes = ["5", "6", "7"];
      inStock = true;
      featured = false;
      rating = 4.2;
      reviewCount = 115;
      discount = 9;
      isNew = false;
    },
    {
      id = 22;
      name = "Puma Kid's Sneakers";
      description = "Colorful and supportive sneakers for active kids.";
      price = 2299.0;
      category = "Kids";
      brand = "Puma";
      sizes = ["3", "4", "5", "6"];
      inStock = true;
      featured = false;
      rating = 4.8;
      reviewCount = 630;
      discount = 21;
      isNew = true;
    },
    {
      id = 23;
      name = "Woodland Formal Lace-Ups";
      description = "Premium quality, elegant men's formal lace-up shoes.";
      price = 5999.0;
      category = "Formal";
      brand = "Woodland";
      sizes = ["7", "8", "9", "10", "11"];
      inStock = true;
      featured = true;
      rating = 4.5;
      reviewCount = 210;
      discount = 17;
      isNew = false;
    },
    {
      id = 24;
      name = "Bata Unisex Sports Trainers";
      description = "Affordable all-purpose sport trainers for all ages.";
      price = 1899.0;
      category = "Sports";
      brand = "Bata";
      sizes = ["5", "6", "7", "8", "9", "10"];
      inStock = false;
      featured = false;
      rating = 4.3;
      reviewCount = 1560;
      discount = 14;
      isNew = true;
    },
    {
      id = 25;
      name = "Red Tape Women`s Loafers";
      description = "Classic loafer style with feminine elegance.";
      price = 2899.0;
      category = "Women";
      brand = "Red Tape";
      sizes = ["6", "7", "8"];
      inStock = false;
      featured = false;
      rating = 4.5;
      reviewCount = 290;
      discount = 11;
      isNew = true;
    },
    {
      id = 26;
      name = "Liberty Men's Flip Flops";
      description = "Durable, affordable casual flip-flops for men.";
      price = 599.0;
      category = "Casual";
      brand = "Liberty";
      sizes = ["7", "8", "9", "10"];
      inStock = true;
      featured = false;
      rating = 4.9;
      reviewCount = 470;
      discount = 10;
      isNew = false;
    },
    {
      id = 27;
      name = "Nike Sports Sliders";
      description = "Popular, comfortable sports sliders for every athlete.";
      price = 2999.0;
      category = "Sports";
      brand = "Nike";
      sizes = ["6", "7", "8", "9", "10"];
      inStock = true;
      featured = false;
      rating = 4.7;
      reviewCount = 1330;
      discount = 18;
      isNew = true;
    },
    {
      id = 28;
      name = "Bata Girl's Sandals";
      description = "Affordable, cute sandals for girls' everyday style.";
      price = 899.0;
      category = "Kids";
      brand = "Bata";
      sizes = ["4", "5", "6"];
      inStock = true;
      featured = false;
      rating = 4.2;
      reviewCount = 90;
      discount = 2;
      isNew = false;
    },
    {
      id = 29;
      name = "Red Tape Men's Driving Shoes";
      description = "Trendy, soft driving shoes designed for everyday comfort.";
      price = 3699.0;
      category = "Casual";
      brand = "Red Tape";
      sizes = ["6", "7", "8", "9", "10"];
      inStock = true;
      featured = false;
      rating = 4.3;
      reviewCount = 330;
      discount = 15;
      isNew = false;
    },
    {
      id = 30;
      name = "Adidas Kids Casual Trainers";
      description = "Versatile casual trainers designed for active kids.";
      price = 2099.0;
      category = "Kids";
      brand = "Adidas";
      sizes = ["3", "4", "5", "6"];
      inStock = true;
      featured = true;
      rating = 4.8;
      reviewCount = 900;
      discount = 21;
      isNew = true;
    }
  ];

  let brands : [Text] = [
    "Nike",
    "Adidas",
    "Puma",
    "Reebok",
    "Bata",
    "Woodland",
    "Red Tape",
    "Metro",
    "Khadim",
    "Liberty",
  ];

  let storeInfo : StoreInfo = {
    name = "StepStyle";
    tagline = "Walk in Style, Step with Confidence";
    whatsapp = "+919351469466";
  };

  public shared ({ caller }) func getAllProducts() : async [Product] {
    products;
  };

  public shared ({ caller }) func getProductById(productId : Nat) : async Product {
    switch (products.find(func(product) { product.id == productId })) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.filter(func(product) { Text.equal(product.category, category) });
  };

  public shared ({ caller }) func getFeaturedProducts() : async [Product] {
    products.filter(func(product) { product.featured });
  };

  public shared ({ caller }) func searchProducts(keyword : Text) : async [Product] {
    let lowerKeyword = keyword.toLower();
    products.filter(
      func(product) {
        product.name.toLower().contains(#text lowerKeyword) or
        product.description.toLower().contains(#text lowerKeyword)
      }
    );
  };

  public shared ({ caller }) func getStoreInfo() : async StoreInfo {
    storeInfo;
  };

  public shared ({ caller }) func getProductsByPriceRange(minPrice : Float, maxPrice : Float) : async [Product] {
    products.filter(
      func(product) {
        product.price >= minPrice and product.price <= maxPrice
      }
    );
  };

  public shared ({ caller }) func getProductsBySize(size : Text) : async [Product] {
    products.filter(
      func(product) {
        switch (product.sizes.find(func(s) { Text.equal(s, size) })) {
          case (null) { false };
          case (?_) { true };
        };
      }
    );
  };

  public shared ({ caller }) func getInStockProducts() : async [Product] {
    products.filter(func(product) { product.inStock });
  };

  public shared ({ caller }) func getProductsByMultipleCategories(categories : [Text]) : async [Product] {
    products.filter(
      func(product) {
        switch (categories.find(func(category) { Text.equal(product.category, category) })) {
          case (null) { false };
          case (?_) { true };
        };
      }
    );
  };

  public shared ({ caller }) func getProductsByBrand(brand : Text) : async [Product] {
    products.filter(func(product) { Text.equal(product.brand, brand) });
  };

  public shared ({ caller }) func getNewArrivals() : async [Product] {
    products.filter(func(product) { product.isNew });
  };

  public shared ({ caller }) func getProductsOnDiscount() : async [Product] {
    products.filter(func(product) { product.discount > 0 });
  };

  public shared ({ caller }) func getBrands() : async [Text] {
    brands;
  };
};
