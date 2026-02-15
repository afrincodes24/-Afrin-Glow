import { useState } from "react";
import { Search, ShoppingCart, Heart, User, Menu, X, Globe } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { key: "home", path: "/" },
  { key: "beauty", path: "/products?category=Beauty" },
  { key: "fashion", path: "/products?category=Fashion" },
  { key: "accessories", path: "/products?category=Accessories" },
  { key: "wellness", path: "/products?category=Wellness" },
];

const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const { totalItems: cartCount, setIsCartOpen } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { setIsAuthOpen, isLoggedIn, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="brand-gradient">
        <div className="container mx-auto px-6 py-1.5 flex items-center justify-between">
          <p className="font-body text-xs text-primary-foreground/90 hidden md:block">
            {language === "en" ? "✨ Free shipping on orders over ৳2000" : "✨ ৳২০০০ এর উপরে অর্ডারে ফ্রি শিপিং"}
          </p>
          <button onClick={() => setLanguage(language === "en" ? "bn" : "en")}
            className="flex items-center gap-1.5 text-primary-foreground/90 hover:text-primary-foreground font-body text-xs transition-colors ml-auto">
            <Globe className="w-3.5 h-3.5" />
            {language === "en" ? "বাংলা" : "English"}
          </button>
        </div>
      </div>

      <nav className="container mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex-shrink-0">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-gradient">Afrin Glow</h1>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ key, path }) => (
            <Link key={key} to={path}
              className="font-body text-sm font-medium text-foreground hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
              {t(key)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <form onSubmit={handleSearch} className={`${searchOpen ? "flex" : "hidden md:flex"} items-center bg-muted rounded-full px-4 py-2 gap-2 transition-all`}>
            <Search className="w-4 h-4 text-muted-foreground" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={t("searchPlaceholder")}
              className="bg-transparent border-none outline-none text-sm font-body text-foreground placeholder:text-muted-foreground w-40 lg:w-56" />
          </form>

          <button onClick={() => setSearchOpen(!searchOpen)} className="md:hidden p-2 text-foreground hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>

          <button onClick={() => setIsCartOpen(true)} className="p-2 text-foreground hover:text-primary transition-colors relative" aria-label={t("cart")}>
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-body font-bold flex items-center justify-center">{cartCount}</span>
            )}
          </button>

          <Link to="/wishlist" className="p-2 text-foreground hover:text-primary transition-colors relative" aria-label={t("wishlist")}>
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-body font-bold flex items-center justify-center">{wishlistCount}</span>
            )}
          </Link>

          {isLoggedIn && user ? (
            <Link to="/dashboard" className="p-2 text-foreground hover:text-primary transition-colors relative" aria-label={t("account")}>
              <div className="w-6 h-6 rounded-full brand-gradient flex items-center justify-center text-primary-foreground text-[10px] font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </Link>
          ) : (
            <button onClick={() => setIsAuthOpen(true)} className="p-2 text-foreground hover:text-primary transition-colors relative" aria-label={t("account")}>
              <User className="w-5 h-5" />
            </button>
          )}

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-foreground hover:text-primary transition-colors">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card animate-slide-in-right">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            {navLinks.map(({ key, path }) => (
              <Link key={key} to={path} onClick={() => setMenuOpen(false)}
                className="font-body text-base font-medium text-foreground hover:text-primary transition-colors py-2">
                {t(key)}
              </Link>
            ))}
            {isLoggedIn && (
              <>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="font-body text-base font-medium text-foreground hover:text-primary transition-colors py-2">
                  {language === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}
                </Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)} className="font-body text-base font-medium text-foreground hover:text-primary transition-colors py-2">
                  {language === "bn" ? "আমার অর্ডার" : "My Orders"}
                </Link>
                <Link to="/messages" onClick={() => setMenuOpen(false)} className="font-body text-base font-medium text-foreground hover:text-primary transition-colors py-2">
                  {language === "bn" ? "মেসেজ" : "Messages"}
                </Link>
                <Link to="/settings" onClick={() => setMenuOpen(false)} className="font-body text-base font-medium text-foreground hover:text-primary transition-colors py-2">
                  {language === "bn" ? "সেটিংস" : "Settings"}
                </Link>
                {user?.email.includes("admin") && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)} className="font-body text-base font-medium text-primary hover:text-secondary transition-colors py-2">
                    Admin Panel
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
