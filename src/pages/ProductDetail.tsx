import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingCart, Star, Sparkles, Minus, Plus, ChevronLeft, ZoomIn } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";
import { allProducts } from "@/data/products";
import { Review } from "@/types/store";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { toast } from "sonner";

const REVIEWS_KEY = "afrin_glow_reviews";

const getReviews = (productId: number): Review[] => {
  try {
    const all: Review[] = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "[]");
    return all.filter(r => r.productId === productId && r.approved);
  } catch { return []; }
};

const addReview = (review: Review) => {
  try {
    const all: Review[] = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "[]");
    localStorage.setItem(REVIEWS_KEY, JSON.stringify([...all, review]));
  } catch {}
};

const ProductDetail = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isLoggedIn, user } = useAuth();

  const product = allProducts.find(p => p.id === Number(id));
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [zoomed, setZoomed] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState<Review[]>(product ? getReviews(product.id) : []);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="font-display text-2xl text-foreground">Product not found</h1>
          <Link to="/products" className="text-primary font-body mt-4 inline-block">← Back to Products</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      toast.error("Please select a size");
      return;
    }
    for (let i = 0; i < qty; i++) addToCart(product);
  };

  const handleSubmitReview = () => {
    if (!isLoggedIn || !user) { toast.error("Please login to review"); return; }
    if (!reviewText.trim()) { toast.error("Please write a review"); return; }
    const review: Review = {
      id: crypto.randomUUID(),
      productId: product.id,
      userId: user.id,
      userName: user.name,
      rating: reviewRating,
      comment: reviewText,
      date: new Date().toISOString(),
      approved: true,
    };
    addReview(review);
    setReviews(prev => [...prev, review]);
    setReviewText("");
    setReviewRating(5);
    toast.success("Review submitted! 💜");
  };

  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : product.rating;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-body text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link> ›
          <Link to="/products" className="hover:text-primary">{product.category}</Link> ›
          <span className="text-foreground">{product.subcategory}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="relative">
            <div className={`aspect-square bg-accent rounded-xl overflow-hidden flex items-center justify-center cursor-zoom-in ${zoomed ? "fixed inset-0 z-50 rounded-none bg-background/95" : ""}`}
              onClick={() => setZoomed(!zoomed)}>
              <Sparkles className={`${zoomed ? "w-32 h-32" : "w-24 h-24"} text-primary/20`} />
              {!zoomed && (
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center">
                  <ZoomIn className="w-5 h-5 text-foreground" />
                </div>
              )}
            </div>
            {zoomed && (
              <button onClick={() => setZoomed(false)} className="fixed top-6 right-6 z-50 p-2 rounded-full bg-card border border-border">
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-body text-muted-foreground mb-1">{product.brand} · {product.sku}</p>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                {language === "bn" ? product.namebn : product.name}
              </h1>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-4 h-4 ${s <= Math.round(Number(avgRating)) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                  ))}
                </div>
                <span className="text-sm font-body text-muted-foreground">{avgRating} ({reviews.length + product.reviews} {language === "bn" ? "রিভিউ" : "reviews"})</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-foreground">৳{product.price}</span>
              {product.oldPrice && (
                <>
                  <span className="font-body text-lg text-muted-foreground line-through">৳{product.oldPrice}</span>
                  <span className="px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-body font-semibold">
                    {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="font-body text-muted-foreground leading-relaxed">
              {language === "bn" ? product.descriptionbn : product.description}
            </p>

            {/* Sizes */}
            {product.sizes && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-body font-semibold text-sm text-foreground">{language === "bn" ? "সাইজ" : "Size"}</span>
                  <button onClick={() => setShowSizeChart(!showSizeChart)} className="text-xs font-body text-primary hover:underline">
                    {language === "bn" ? "সাইজ চার্ট" : "Size Chart"}
                  </button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map(s => (
                    <button key={s} onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2 rounded-lg text-sm font-body border transition-colors ${selectedSize === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:border-primary"}`}>
                      {s}
                    </button>
                  ))}
                </div>
                {showSizeChart && (
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <table className="w-full text-xs font-body">
                      <thead><tr className="text-muted-foreground"><th className="py-1 text-left">Size</th><th>Chest</th><th>Waist</th><th>Length</th></tr></thead>
                      <tbody>
                        <tr><td className="py-1">S</td><td className="text-center">34"</td><td className="text-center">28"</td><td className="text-center">38"</td></tr>
                        <tr><td className="py-1">M</td><td className="text-center">36"</td><td className="text-center">30"</td><td className="text-center">39"</td></tr>
                        <tr><td className="py-1">L</td><td className="text-center">38"</td><td className="text-center">32"</td><td className="text-center">40"</td></tr>
                        <tr><td className="py-1">XL</td><td className="text-center">40"</td><td className="text-center">34"</td><td className="text-center">41"</td></tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 border border-border rounded-lg px-3 py-2">
                <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="w-4 h-4" /></button>
                <span className="font-body font-semibold w-8 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)}><Plus className="w-4 h-4" /></button>
              </div>
              <button onClick={handleAddToCart}
                className="flex-1 py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold brand-glow hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                {language === "bn" ? "কার্টে যোগ করুন" : "Add to Cart"}
              </button>
              <button onClick={() => isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product)}
                className={`p-3 rounded-full border transition-colors ${isInWishlist(product.id) ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary"}`}>
                <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="text-sm font-body text-muted-foreground">
              {product.stock > 0 ? (
                <span className="text-green-600">✓ {language === "bn" ? "স্টকে আছে" : `In Stock (${product.stock} available)`}</span>
              ) : (
                <span className="text-destructive">{language === "bn" ? "স্টকে নেই" : "Out of Stock"}</span>
              )}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-foreground mb-8">{language === "bn" ? "রিভিউ" : "Reviews"}</h2>

          {isLoggedIn && (
            <div className="bg-card p-6 rounded-xl border border-border mb-8">
              <h3 className="font-body font-semibold mb-4">{language === "bn" ? "রিভিউ লিখুন" : "Write a Review"}</h3>
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(s => (
                  <button key={s} onClick={() => setReviewRating(s)}>
                    <Star className={`w-6 h-6 ${s <= reviewRating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                  </button>
                ))}
              </div>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
                placeholder={language === "bn" ? "আপনার মতামত লিখুন..." : "Share your experience..."}
                className="w-full p-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary resize-none h-24"
              />
              <button onClick={handleSubmitReview}
                className="mt-3 px-6 py-2 rounded-full bg-primary text-primary-foreground text-sm font-body font-semibold hover:opacity-90 transition-opacity">
                {language === "bn" ? "জমা দিন" : "Submit Review"}
              </button>
            </div>
          )}

          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map(r => (
                <div key={r.id} className="p-4 bg-accent/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full brand-gradient flex items-center justify-center text-primary-foreground text-xs font-bold">
                      {r.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold text-foreground">{r.userName}</p>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} className={`w-3 h-3 ${s <= r.rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                        ))}
                      </div>
                    </div>
                    <span className="ml-auto text-xs font-body text-muted-foreground">{new Date(r.date).toLocaleDateString()}</span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground">{r.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-body text-muted-foreground text-center py-8">{language === "bn" ? "এখনো কোনো রিভিউ নেই" : "No reviews yet. Be the first!"}</p>
          )}
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8">{language === "bn" ? "সম্পর্কিত পণ্য" : "Related Products"}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="bg-card rounded-lg overflow-hidden border border-border hover:brand-glow-sm transition-all">
                  <div className="aspect-[3/4] bg-accent flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-primary/20" />
                  </div>
                  <div className="p-3">
                    <h4 className="font-body text-sm font-medium text-foreground line-clamp-1">{language === "bn" ? p.namebn : p.name}</h4>
                    <p className="font-body font-bold text-foreground mt-1">৳{p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default ProductDetail;
