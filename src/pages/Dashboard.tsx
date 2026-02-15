import { Link, useNavigate } from "react-router-dom";
import { Package, Heart, MessageCircle, Settings, MapPin, ShoppingCart, User, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

const Dashboard = () => {
  const { language } = useLanguage();
  const { user, isLoggedIn, setIsAuthOpen, orders } = useAuth();
  const { totalItems: wishlistCount } = useWishlist();
  const navigate = useNavigate();

  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="font-display text-2xl text-foreground mb-4">{language === "bn" ? "লগইন করুন" : "Please Login"}</h1>
          <button onClick={() => setIsAuthOpen(true)} className="px-6 py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold">
            {language === "bn" ? "লগইন" : "Login"}
          </button>
        </div>
        <CartDrawer />
        <AuthModal />
      </div>
    );
  }

  const recentOrders = orders.slice(0, 3);
  const chatMessages = (() => {
    try {
      const all = JSON.parse(localStorage.getItem("afrin_glow_chat") || "{}");
      return (all[user.id] || []).length;
    } catch { return 0; }
  })();

  const menuItems = [
    { icon: Package, label: language === "bn" ? "আমার অর্ডার" : "My Orders", count: orders.length, path: "/orders", color: "text-blue-500" },
    { icon: Heart, label: language === "bn" ? "উইশলিস্ট" : "Wishlist", count: wishlistCount, path: "/wishlist", color: "text-pink-500" },
    { icon: MessageCircle, label: language === "bn" ? "মেসেজ" : "Messages", count: chatMessages, path: "/messages", color: "text-green-500" },
    { icon: MapPin, label: language === "bn" ? "ঠিকানা" : "Addresses", path: "/settings#addresses", color: "text-orange-500" },
    { icon: Settings, label: language === "bn" ? "সেটিংস" : "Settings", path: "/settings", color: "text-muted-foreground" },
  ];

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    refunded: "bg-red-100 text-red-800",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8 max-w-5xl">
        {/* Profile Header */}
        <div className="bg-card rounded-2xl border border-border p-6 mb-6 flex flex-col md:flex-row items-center gap-4">
          <div className="w-16 h-16 rounded-full brand-gradient flex items-center justify-center text-primary-foreground font-display text-2xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="font-display text-2xl font-bold text-foreground">{language === "bn" ? `স্বাগতম, ${user.name}!` : `Welcome, ${user.name}!`}</h1>
            <p className="font-body text-sm text-muted-foreground">{user.email}</p>
          </div>
          <Link to="/settings" className="px-4 py-2 rounded-full border border-border text-sm font-body text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
            <Settings className="w-4 h-4 inline mr-1" />
            {language === "bn" ? "প্রোফাইল সম্পাদনা" : "Edit Profile"}
          </Link>
        </div>

        {/* Quick Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
          {menuItems.map(item => (
            <Link key={item.path} to={item.path}
              className="bg-card rounded-xl border border-border p-4 flex flex-col items-center gap-2 hover:border-primary hover:brand-glow-sm transition-all">
              <item.icon className={`w-6 h-6 ${item.color}`} />
              <span className="font-body text-xs font-medium text-foreground text-center">{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <span className="text-[10px] font-body font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">{item.count}</span>
              )}
            </Link>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="font-display text-lg font-bold text-foreground">
              {language === "bn" ? "সাম্প্রতিক অর্ডার" : "Recent Orders"}
            </h2>
            <Link to="/orders" className="font-body text-sm text-primary hover:text-secondary flex items-center gap-1">
              {language === "bn" ? "সব দেখুন" : "View All"} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="p-8 text-center">
              <ShoppingCart className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="font-body text-sm text-muted-foreground">{language === "bn" ? "কোনো অর্ডার নেই" : "No orders yet"}</p>
              <Link to="/products" className="inline-block mt-3 px-4 py-2 rounded-full brand-gradient text-primary-foreground text-sm font-body font-semibold">
                {language === "bn" ? "শপিং শুরু করুন" : "Start Shopping"}
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentOrders.map(order => (
                <div key={order.id} className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-accent/30 transition-colors">
                  <div>
                    <p className="font-body text-sm font-bold text-foreground">{order.id}</p>
                    <p className="font-body text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString()} · {order.items.length} {language === "bn" ? "আইটেম" : "items"}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-body font-semibold capitalize ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                    <span className="font-body font-bold text-foreground">৳{order.total}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default Dashboard;
