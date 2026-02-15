import { Heart, ShoppingCart, Star, Sparkles, Zap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { Product } from "@/types/store";
import { allProducts } from "@/data/products";
import { Link, useNavigate } from "react-router-dom";

const trendingProducts = allProducts.filter(p => p.badge === "Bestseller" || p.rating >= 4.7).slice(0, 8);

const badgeColors: Record<string, string> = {
  "Bestseller": "bg-primary text-primary-foreground",
  "New": "bg-secondary text-secondary-foreground",
  "Sale": "bg-destructive text-destructive-foreground",
  "Premium": "bg-foreground text-background",
};

const TrendingProducts = () => {
  const { t, language } = useLanguage();
  const { addToCart, setIsCartOpen } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  const handleBuyNow = (product: Product) => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <section className="py-16 brand-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">{t("trending")}</h2>
          <Link to="/products" className="font-body font-semibold text-primary hover:text-secondary transition-colors">
            {t("viewAll")} →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {trendingProducts.map((product) => (
            <div key={product.id} className="group bg-card rounded-lg overflow-hidden border border-border hover:brand-glow-sm transition-all duration-300 hover:-translate-y-1 relative">
              <Link to={`/product/${product.id}`} className="relative aspect-[3/4] bg-accent overflow-hidden block">
                <div className="w-full h-full bg-gradient-to-br from-accent to-muted flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-primary/20" />
                </div>
                {product.badge && (
                  <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-body font-semibold ${badgeColors[product.badge] || "bg-primary text-primary-foreground"}`}>
                    {product.badge}
                  </span>
                )}
              </Link>
              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => toggleWishlist(product)}
                  className={`w-9 h-9 rounded-full glass flex items-center justify-center transition-colors ${isInWishlist(product.id) ? "bg-primary text-primary-foreground" : "hover:bg-primary hover:text-primary-foreground"}`}>
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-body font-medium text-foreground text-sm mb-1 line-clamp-1">
                  {language === "bn" ? product.namebn : product.name}
                </h3>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                  <span className="text-xs font-body text-muted-foreground">{product.rating} ({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-body font-bold text-foreground">৳{product.price}</span>
                  {product.oldPrice && (
                    <span className="font-body text-sm text-muted-foreground line-through">৳{product.oldPrice}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => addToCart(product)}
                    className="flex-1 py-2 rounded-full border border-primary text-primary text-xs font-body font-semibold hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-1">
                    <ShoppingCart className="w-3.5 h-3.5" /> {language === "bn" ? "কার্টে" : "Cart"}
                  </button>
                  <button onClick={() => handleBuyNow(product)}
                    className="flex-1 py-2 rounded-full brand-gradient text-primary-foreground text-xs font-body font-semibold hover:opacity-90 flex items-center justify-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> {language === "bn" ? "কিনুন" : "Buy"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
