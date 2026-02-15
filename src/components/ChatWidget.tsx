import { useState } from "react";
import { MessageCircle, Send, X, Minimize2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChatMessage } from "@/types/store";

const CHAT_KEY = "afrin_glow_chat";

const getChatMessages = (userId: string): ChatMessage[] => {
  try {
    const all = JSON.parse(localStorage.getItem(CHAT_KEY) || "{}");
    return all[userId] || [];
  } catch { return []; }
};

const saveChatMessage = (userId: string, msg: ChatMessage) => {
  try {
    const all = JSON.parse(localStorage.getItem(CHAT_KEY) || "{}");
    if (!all[userId]) all[userId] = [];
    all[userId].push(msg);
    localStorage.setItem(CHAT_KEY, JSON.stringify(all));
  } catch {}
};

const ChatWidget = () => {
  const { isLoggedIn, user } = useAuth();
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    user ? getChatMessages(user.id) : []
  );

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
    saveChatMessage(user.id, msg);
    setMessages(prev => [...prev, msg]);
    setMessage("");

    // Auto-reply simulation
    setTimeout(() => {
      const reply: ChatMessage = {
        id: crypto.randomUUID(),
        senderId: "admin",
        senderName: "Afrin Glow Support",
        message: language === "bn"
          ? "ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। 💜"
          : "Thank you for reaching out! We'll get back to you shortly. 💜",
        timestamp: new Date().toISOString(),
        isAdmin: true,
      };
      saveChatMessage(user.id, reply);
      setMessages(prev => [...prev, reply]);
    }, 1500);
  };

  if (!isLoggedIn || !user) {
    return (
      <button onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full brand-gradient text-primary-foreground brand-glow flex items-center justify-center hover:scale-110 transition-transform">
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  if (!open) {
    return (
      <button onClick={() => { setOpen(true); setMinimized(false); setMessages(getChatMessages(user.id)); }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full brand-gradient text-primary-foreground brand-glow flex items-center justify-center hover:scale-110 transition-transform">
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-40 w-80 bg-card rounded-2xl border border-border shadow-2xl overflow-hidden flex flex-col ${minimized ? "h-14" : "h-[450px]"} transition-all`}>
      {/* Header */}
      <div className="brand-gradient px-4 py-3 flex items-center justify-between flex-shrink-0 cursor-pointer" onClick={() => setMinimized(!minimized)}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="font-body text-sm font-semibold text-primary-foreground">Afrin Glow</p>
            <p className="font-body text-[10px] text-primary-foreground/70">{language === "bn" ? "অনলাইন" : "Online"}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={(e) => { e.stopPropagation(); setMinimized(!minimized); }} className="p-1 text-primary-foreground/80 hover:text-primary-foreground">
            <Minimize2 className="w-4 h-4" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setOpen(false); }} className="p-1 text-primary-foreground/80 hover:text-primary-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <div className="bg-accent p-3 rounded-lg rounded-tl-none max-w-[85%]">
              <p className="font-body text-xs text-muted-foreground mb-1">Afrin Glow Support</p>
              <p className="font-body text-sm text-foreground">
                {language === "bn" ? "হ্যালো! কিভাবে সাহায্য করতে পারি? 💜" : "Hello! How can we help you today? 💜"}
              </p>
            </div>
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.isAdmin ? "justify-start" : "justify-end"}`}>
                <div className={`p-3 rounded-lg max-w-[85%] ${msg.isAdmin ? "bg-accent rounded-tl-none" : "brand-gradient text-primary-foreground rounded-tr-none"}`}>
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
          <div className="p-3 border-t border-border flex-shrink-0">
            <div className="flex gap-2">
              <input value={message} onChange={e => setMessage(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSend()}
                placeholder={language === "bn" ? "মেসেজ লিখুন..." : "Type a message..."}
                className="flex-1 px-3 py-2 rounded-full bg-muted text-sm font-body outline-none focus:ring-1 focus:ring-primary" />
              <button onClick={handleSend}
                className="w-9 h-9 rounded-full brand-gradient text-primary-foreground flex items-center justify-center hover:opacity-90">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatWidget;
