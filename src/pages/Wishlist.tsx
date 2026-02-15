import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Sparkles, Trash2, Star } from "lucide-react";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

const Wishlist = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          <Heart className="inline w-7 h-7 text-primary mr-2" />
          {language === "bn" ? "উইশলিস্ট" : "My Wishlist"}
        </h1>
        <p className="font-body text-muted-foreground mb-8">{items.length} {language === "bn" ? "টি আইটেম" : "items"}</p>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="font-body text-muted-foreground mb-4">{language === "bn" ? "উইশলিস্ট খালি" : "Your wishlist is empty"}</p>
            <Link to="/products" className="px-6 py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold inline-block">
              {language === "bn" ? "শপিং করুন" : "Explore Products"}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {items.map(product => (
              <div key={product.id} className="group bg-card rounded-lg overflow-hidden border border-border hover:brand-glow-sm transition-all">
                <Link to={`/product/${product.id}`} className="aspect-[3/4] bg-accent flex items-center justify-center block">
                  <Sparkles className="w-12 h-12 text-primary/20" />
                </Link>
                <div className="p-4">
                  <h3 className="font-body font-medium text-foreground text-sm mb-1 line-clamp-1">
                    {language === "bn" ? product.namebn : product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                    <span className="text-xs font-body text-muted-foreground">{product.rating}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-body font-bold text-foreground">৳{product.price}</span>
                    {product.oldPrice && <span className="font-body text-sm text-muted-foreground line-through">৳{product.oldPrice}</span>}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => addToCart(product)}
                      className="flex-1 py-2 rounded-full bg-primary text-primary-foreground text-xs font-body font-semibold hover:opacity-90 flex items-center justify-center gap-1">
                      <ShoppingCart className="w-3.5 h-3.5" /> {language === "bn" ? "কার্টে" : "Add"}
                    </button>
                    <button onClick={() => removeFromWishlist(product.id)}
                      className="p-2 rounded-full border border-border text-muted-foreground hover:text-destructive hover:border-destructive transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default Wishlist;
