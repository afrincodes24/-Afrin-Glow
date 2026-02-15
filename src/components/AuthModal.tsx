import { useState } from "react";
import { X, Mail, Lock, User as UserIcon, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";

import { useNavigate } from "react-router-dom";

const AuthModal = () => {
  const { isAuthOpen, setIsAuthOpen, authTab, setAuthTab, login, signup, isLoggedIn, user, logout, orders } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  if (!isAuthOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "login") {
      if (login(email, password)) {
        setIsAuthOpen(false);
        resetForm();
        if (email.includes("admin")) {
          navigate("/admin");
        }
      }
    } else {
      if (signup(name, email, password)) {
        setIsAuthOpen(false);
        resetForm();
      }
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    shipped: "bg-blue-100 text-blue-800",
    delivered: "bg-green-100 text-green-800",
    refunded: "bg-red-100 text-red-800",
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsAuthOpen(false)} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="font-display text-xl font-bold text-foreground">
              {isLoggedIn
                ? (language === "bn" ? "আমার অ্যাকাউন্ট" : "My Account")
                : (authTab === "login"
                  ? (language === "bn" ? "লগইন" : "Login")
                  : (language === "bn" ? "সাইন আপ" : "Sign Up"))}
            </h2>
            <button onClick={() => setIsAuthOpen(false)} className="p-2 hover:bg-accent rounded-full transition-colors">
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          <div className="p-6">
            {isLoggedIn && user ? (
              <div className="space-y-6">
                {/* Profile */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full brand-gradient flex items-center justify-center text-primary-foreground font-display text-xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-foreground">{user.name}</h3>
                    <p className="font-body text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>

                {/* Orders toggle */}
                <button onClick={() => setShowOrders(!showOrders)}
                  className="w-full py-3 rounded-lg bg-accent text-foreground font-body font-semibold text-sm hover:bg-accent/80 transition-colors">
                  {language === "bn" ? "আমার অর্ডারসমূহ" : "My Orders"} ({orders.length})
                </button>

                {showOrders && (
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {orders.length === 0 ? (
                      <p className="text-center font-body text-sm text-muted-foreground py-4">
                        {language === "bn" ? "কোনো অর্ডার নেই" : "No orders yet"}
                      </p>
                    ) : (
                      orders.map((order) => (
                        <div key={order.id} className="p-3 bg-accent/50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-body text-xs font-bold text-foreground">{order.id}</span>
                            <span className={`text-xs font-body font-semibold px-2 py-0.5 rounded-full ${statusColors[order.status]}`}>
                              {order.status}
                            </span>
                          </div>
                          <p className="font-body text-xs text-muted-foreground">
                            {new Date(order.date).toLocaleDateString()} • {order.items.length} items
                          </p>
                          <p className="font-body text-sm font-bold text-primary mt-1">৳{order.total}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                <button onClick={() => { logout(); setIsAuthOpen(false); }}
                  className="w-full py-3 rounded-full border-2 border-destructive text-destructive font-body font-semibold hover:bg-destructive hover:text-destructive-foreground transition-colors">
                  {language === "bn" ? "লগআউট" : "Logout"}
                </button>
              </div>
            ) : (
              <>
                {/* Tabs */}
                <div className="flex mb-6 bg-accent rounded-full p-1">
                  <button onClick={() => setAuthTab("login")}
                    className={`flex-1 py-2 rounded-full text-sm font-body font-semibold transition-colors ${authTab === "login" ? "brand-gradient text-primary-foreground" : "text-muted-foreground"}`}>
                    {language === "bn" ? "লগইন" : "Login"}
                  </button>
                  <button onClick={() => setAuthTab("signup")}
                    className={`flex-1 py-2 rounded-full text-sm font-body font-semibold transition-colors ${authTab === "signup" ? "brand-gradient text-primary-foreground" : "text-muted-foreground"}`}>
                    {language === "bn" ? "সাইন আপ" : "Sign Up"}
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {authTab === "signup" && (
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
                        placeholder={language === "bn" ? "আপনার নাম" : "Full Name"}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary transition-colors" />
                    </div>
                  )}
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder={language === "bn" ? "ইমেইল" : "Email"}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)}
                      placeholder={language === "bn" ? "পাসওয়ার্ড" : "Password"}
                      className="w-full pl-10 pr-10 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary transition-colors" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button type="submit"
                    className="w-full py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold brand-glow hover:opacity-90 transition-opacity">
                    {authTab === "login"
                      ? (language === "bn" ? "লগইন করুন" : "Login")
                      : (language === "bn" ? "অ্যাকাউন্ট তৈরি করুন" : "Create Account")}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
