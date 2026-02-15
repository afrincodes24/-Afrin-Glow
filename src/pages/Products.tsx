import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star, Sparkles, SlidersHorizontal, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { allProducts, categories, brands, colors as allColors } from "@/data/products";
import { Product } from "@/types/store";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

const Products = () => {
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);
  const [sortBy, setSortBy] = useState("popular");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    let result = allProducts;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.namebn.includes(q) || p.sku.toLowerCase().includes(q));
    }
    if (selectedCategory) result = result.filter(p => p.category === selectedCategory);
    if (selectedSubcategory) result = result.filter(p => p.subcategory === selectedSubcategory);
    if (selectedBrands.length) result = result.filter(p => selectedBrands.includes(p.brand));
    if (selectedColors.length) result = result.filter(p => selectedColors.includes(p.color));
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case "price-low": return [...result].sort((a, b) => a.price - b.price);
      case "price-high": return [...result].sort((a, b) => b.price - a.price);
      case "rating": return [...result].sort((a, b) => b.rating - a.rating);
      case "newest": return [...result].sort((a, b) => b.id - a.id);
      default: return [...result].sort((a, b) => b.reviews - a.reviews);
    }
  }, [searchQuery, selectedCategory, selectedSubcategory, selectedBrands, selectedColors, priceRange, sortBy]);

  const toggleBrand = (b: string) => setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);
  const toggleColor = (c: string) => setSelectedColors(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  const clearFilters = () => { setSelectedCategory(""); setSelectedSubcategory(""); setSelectedBrands([]); setSelectedColors([]); setPriceRange([0, 15000]); setSearchQuery(""); };

  const subcategories = selectedCategory ? categories.find(c => c.name === selectedCategory)?.subcategories || [] : [];

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  const badgeColors: Record<string, string> = {
    "Bestseller": "bg-primary text-primary-foreground",
    "New": "bg-secondary text-secondary-foreground",
    "Sale": "bg-destructive text-destructive-foreground",
    "Premium": "bg-foreground text-background",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              {language === "bn" ? "সব পণ্য" : "All Products"}
            </h1>
            <p className="font-body text-muted-foreground text-sm mt-1">{filteredProducts.length} {language === "bn" ? "টি পণ্য" : "products"}</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder={language === "bn" ? "পণ্য খুঁজুন..." : "Search products..."}
              className="flex-1 md:w-64 px-4 py-2.5 rounded-full bg-muted border border-border text-sm font-body outline-none focus:border-primary"
            />
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-muted border border-border text-sm font-body outline-none focus:border-primary">
              <option value="popular">{language === "bn" ? "জনপ্রিয়" : "Popular"}</option>
              <option value="newest">{language === "bn" ? "নতুন" : "Newest"}</option>
              <option value="price-low">{language === "bn" ? "কম দাম" : "Price: Low-High"}</option>
              <option value="price-high">{language === "bn" ? "বেশি দাম" : "Price: High-Low"}</option>
              <option value="rating">{language === "bn" ? "রেটিং" : "Top Rated"}</option>
            </select>
            <button onClick={() => setFiltersOpen(!filtersOpen)}
              className="md:hidden p-2.5 rounded-full bg-primary text-primary-foreground">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`${filtersOpen ? "fixed inset-0 z-50 bg-card p-6 overflow-y-auto" : "hidden"} md:block md:static md:w-64 md:flex-shrink-0`}>
            <div className="flex items-center justify-between md:hidden mb-6">
              <h3 className="font-display text-lg font-bold">{language === "bn" ? "ফিল্টার" : "Filters"}</h3>
              <button onClick={() => setFiltersOpen(false)}><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-6">
              {/* Categories */}
              <div>
                <h4 className="font-body font-semibold text-sm text-foreground mb-3">{language === "bn" ? "ক্যাটাগরি" : "Category"}</h4>
                <div className="space-y-2">
                  <button onClick={() => { setSelectedCategory(""); setSelectedSubcategory(""); }}
                    className={`block text-sm font-body transition-colors ${!selectedCategory ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
                    {language === "bn" ? "সব" : "All"}
                  </button>
                  {categories.map(c => (
                    <div key={c.name}>
                      <button onClick={() => { setSelectedCategory(c.name); setSelectedSubcategory(""); }}
                        className={`block text-sm font-body transition-colors ${selectedCategory === c.name ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
                        {c.name}
                      </button>
                      {selectedCategory === c.name && (
                        <div className="ml-4 mt-1 space-y-1">
                          {c.subcategories.map(sc => (
                            <button key={sc} onClick={() => setSelectedSubcategory(sc === selectedSubcategory ? "" : sc)}
                              className={`block text-xs font-body transition-colors ${selectedSubcategory === sc ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
                              {sc}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <h4 className="font-body font-semibold text-sm text-foreground mb-3">{language === "bn" ? "মূল্য" : "Price Range"}</h4>
                <div className="space-y-2">
                  <input type="range" min={0} max={15000} step={100} value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full accent-primary" />
                  <div className="flex justify-between text-xs font-body text-muted-foreground">
                    <span>৳{priceRange[0]}</span>
                    <span>৳{priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Brands */}
              <div>
                <h4 className="font-body font-semibold text-sm text-foreground mb-3">{language === "bn" ? "ব্র্যান্ড" : "Brand"}</h4>
                <div className="space-y-2">
                  {brands.map(b => (
                    <label key={b} className="flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-foreground cursor-pointer">
                      <input type="checkbox" checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)}
                        className="rounded border-border accent-primary" />
                      {b}
                    </label>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <h4 className="font-body font-semibold text-sm text-foreground mb-3">{language === "bn" ? "রং" : "Color"}</h4>
                <div className="flex flex-wrap gap-2">
                  {allColors.slice(0, 10).map(c => (
                    <button key={c} onClick={() => toggleColor(c)}
                      className={`px-3 py-1 rounded-full text-xs font-body border transition-colors ${selectedColors.includes(c) ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary"}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={clearFilters}
                className="w-full py-2 text-sm font-body text-primary hover:text-secondary transition-colors">
                {language === "bn" ? "ফিল্টার মুছুন" : "Clear All Filters"}
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <Sparkles className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="font-body text-muted-foreground">{language === "bn" ? "কোনো পণ্য পাওয়া যায়নি" : "No products found"}</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="group bg-card rounded-lg overflow-hidden border border-border hover:brand-glow-sm transition-all duration-300 hover:-translate-y-1">
                    <Link to={`/product/${product.id}`} className="relative aspect-[3/4] bg-accent overflow-hidden block">
                      <div className="w-full h-full bg-gradient-to-br from-accent to-muted flex items-center justify-center">
                        <Sparkles className="w-12 h-12 text-primary/20" />
                      </div>
                      {product.badge && (
                        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-body font-semibold ${badgeColors[product.badge] || "bg-primary text-primary-foreground"}`}>
                          {product.badge}
                        </span>
                      )}
                      {product.stock < 10 && (
                        <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full bg-destructive/90 text-destructive-foreground text-[10px] font-body">
                          {language === "bn" ? "স্টক কম" : `Only ${product.stock} left`}
                        </span>
                      )}
                    </Link>
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => toggleWishlist(product)}
                        className={`w-9 h-9 rounded-full glass flex items-center justify-center transition-colors ${isInWishlist(product.id) ? "bg-primary text-primary-foreground" : "hover:bg-primary hover:text-primary-foreground"}`}>
                        <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                      </button>
                      <button onClick={() => addToCart(product)}
                        className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-4">
                      <p className="text-[10px] font-body text-muted-foreground mb-1">{product.category} › {product.subcategory}</p>
                      <h3 className="font-body font-medium text-foreground text-sm mb-1 line-clamp-1">
                        {language === "bn" ? product.namebn : product.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                        <span className="text-xs font-body text-muted-foreground">{product.rating} ({product.reviews})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-body font-bold text-foreground">৳{product.price}</span>
                        {product.oldPrice && (
                          <span className="font-body text-sm text-muted-foreground line-through">৳{product.oldPrice}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default Products;
