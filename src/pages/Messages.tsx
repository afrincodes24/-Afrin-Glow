import { useState, useEffect } from "react";
import { MessageCircle, Send, ChevronLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChatMessage } from "@/types/store";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

const CHAT_KEY = "afrin_glow_chat";

const Messages = () => {
  const { language } = useLanguage();
  const { user, isLoggedIn, setIsAuthOpen } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      try {
        const all = JSON.parse(localStorage.getItem(CHAT_KEY) || "{}");
        setMessages(all[user.id] || []);
      } catch { setMessages([]); }
    }
  }, [user]);

  const handleSend = () => {
    if (!message.trim() || !user) return;
    const msg: ChatMessage = {
      id: crypto.randomUUID(),
      senderId: user.id,
      senderName: user.name,
      message: message.trim(),
      timestamp: new Date().toISOString(),
      isAdmin: false,
    };
    const all = JSON.parse(localStorage.getItem(CHAT_KEY) || "{}");
    if (!all[user.id]) all[user.id] = [];
    all[user.id].push(msg);
    localStorage.setItem(CHAT_KEY, JSON.stringify(all));
    setMessages(prev => [...prev, msg]);
    setMessage("");

    // Auto-reply
    setTimeout(() => {
      const reply: ChatMessage = {
        id: crypto.randomUUID(),
        senderId: "admin",
        senderName: "Afrin Glow Support",
        message: language === "bn"
          ? "ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। 💜"
          : "Thank you! We'll get back to you shortly. 💜",
        timestamp: new Date().toISOString(),
        isAdmin: true,
      };
      const allUpdated = JSON.parse(localStorage.getItem(CHAT_KEY) || "{}");
      allUpdated[user.id].push(reply);
      localStorage.setItem(CHAT_KEY, JSON.stringify(allUpdated));
      setMessages(prev => [...prev, reply]);
    }, 1500);
  };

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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8 max-w-3xl flex-1 flex flex-col">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-foreground mb-4">
          <ChevronLeft className="w-4 h-4" /> {language === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}
        </button>

        <h1 className="font-display text-3xl font-bold text-foreground mb-6">
          <MessageCircle className="inline w-7 h-7 text-primary mr-2" />
          {language === "bn" ? "মেসেজ" : "Messages"}
        </h1>

        <div className="bg-card rounded-2xl border border-border flex-1 flex flex-col overflow-hidden" style={{ minHeight: 400 }}>
          {/* Chat Header */}
          <div className="brand-gradient px-6 py-4 flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-body text-sm font-semibold text-primary-foreground">Afrin Glow Support</p>
              <p className="font-body text-[10px] text-primary-foreground/70">{language === "bn" ? "সাধারণত ১ ঘণ্টায় উত্তর দেয়" : "Usually replies within 1 hour"}</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3">
            <div className="bg-accent p-3 rounded-lg rounded-tl-none max-w-[80%]">
              <p className="font-body text-xs text-muted-foreground mb-1">Afrin Glow Support</p>
              <p className="font-body text-sm text-foreground">
                {language === "bn" ? "হ্যালো! কিভাবে সাহায্য করতে পারি? 💜" : "Hello! How can we help you today? 💜"}
              </p>
            </div>
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.isAdmin ? "justify-start" : "justify-end"}`}>
                <div className={`p-3 rounded-lg max-w-[80%] ${msg.isAdmin ? "bg-accent rounded-tl-none" : "brand-gradient text-primary-foreground rounded-tr-none"}`}>
                  {msg.isAdmin && <p className="font-body text-xs text-muted-foreground mb-1">{msg.senderName}</p>}
                  <p className="font-body text-sm">{msg.message}</p>
                  <p className={`font-body text-[10px] mt-1 ${msg.isAdmin ? "text-muted-foreground" : "text-primary-foreground/60"}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border flex-shrink-0">
            <div className="flex gap-2">
              <input value={message} onChange={e => setMessage(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSend()}
                placeholder={language === "bn" ? "মেসেজ লিখুন..." : "Type a message..."}
                className="flex-1 px-4 py-3 rounded-full bg-muted text-sm font-body outline-none focus:ring-2 focus:ring-primary" />
              <button onClick={handleSend}
                className="w-11 h-11 rounded-full brand-gradient text-primary-foreground flex items-center justify-center hover:opacity-90">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default Messages;
