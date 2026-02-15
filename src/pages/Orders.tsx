import { useState } from "react";
import { Package, ChevronRight, RotateCcw } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  refunded: "bg-red-100 text-red-800",
};

const Orders = () => {
  const { language } = useLanguage();
  const { orders, isLoggedIn, setIsAuthOpen } = useAuth();
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [refundReason, setRefundReason] = useState("");

  const handleRefundRequest = (orderId: string) => {
    if (!refundReason.trim()) { toast.error("Please provide a reason"); return; }
    // Store refund request in localStorage
    const allOrders = JSON.parse(localStorage.getItem("afrin_glow_orders") || "[]");
    const updated = allOrders.map((o: any) =>
      o.id === orderId ? { ...o, refundRequest: { reason: refundReason, status: "pending", date: new Date().toISOString() } } : o
    );
    localStorage.setItem("afrin_glow_orders", JSON.stringify(updated));
    setRefundReason("");
    setSelectedOrder(null);
    toast.success("Refund request submitted! We'll review it shortly.");
  };

  if (!isLoggedIn) {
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
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8 max-w-4xl">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          <Package className="inline w-7 h-7 text-primary mr-2" />
          {language === "bn" ? "আমার অর্ডার" : "My Orders"}
        </h1>
        <p className="font-body text-muted-foreground mb-8">{orders.length} {language === "bn" ? "টি অর্ডার" : "orders"}</p>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="font-body text-muted-foreground">{language === "bn" ? "কোনো অর্ডার নেই" : "No orders yet"}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-body font-bold text-foreground">{order.id}</h3>
                      <p className="text-xs font-body text-muted-foreground">{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-body font-semibold capitalize ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                      <span className="font-body font-bold text-foreground">৳{order.total}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {order.items.map(item => (
                      <div key={item.product.id} className="flex justify-between text-sm font-body">
                        <span className="text-muted-foreground">{language === "bn" ? item.product.namebn : item.product.name} × {item.quantity}</span>
                        <span className="text-foreground">৳{item.product.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {order.address && (
                    <p className="text-xs font-body text-muted-foreground mb-4">📍 {order.address}</p>
                  )}

                  {order.refundRequest ? (
                    <div className="p-3 rounded-lg bg-accent text-sm font-body">
                      <p className="font-semibold text-foreground">Refund: <span className="capitalize">{order.refundRequest.status}</span></p>
                      <p className="text-muted-foreground text-xs">{order.refundRequest.reason}</p>
                    </div>
                  ) : (order.status === "delivered" || order.status === "shipped") && (
                    <>
                      {selectedOrder === order.id ? (
                        <div className="space-y-3">
                          <textarea value={refundReason} onChange={e => setRefundReason(e.target.value)}
                            placeholder={language === "bn" ? "রিফান্ডের কারণ" : "Reason for refund..."}
                            className="w-full p-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary resize-none h-20" />
                          <div className="flex gap-2">
                            <button onClick={() => handleRefundRequest(order.id)}
                              className="px-4 py-2 rounded-full bg-destructive text-destructive-foreground text-sm font-body font-semibold hover:opacity-90">
                              {language === "bn" ? "জমা দিন" : "Submit Request"}
                            </button>
                            <button onClick={() => setSelectedOrder(null)}
                              className="px-4 py-2 rounded-full border border-border text-sm font-body text-muted-foreground hover:text-foreground">
                              {language === "bn" ? "বাতিল" : "Cancel"}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button onClick={() => setSelectedOrder(order.id)}
                          className="flex items-center gap-1 text-sm font-body text-primary hover:text-secondary transition-colors">
                          <RotateCcw className="w-4 h-4" /> {language === "bn" ? "রিফান্ড অনুরোধ" : "Request Refund"}
                        </button>
                      )}
                    </>
                  )}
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

export default Orders;
