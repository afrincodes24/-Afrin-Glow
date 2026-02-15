import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const VOUCHERS: Record<string, { type: "percentage" | "fixed"; value: number; minOrder: number }> = {
  GLOW10: { type: "percentage", value: 10, minOrder: 500 },
  SAVE200: { type: "fixed", value: 200, minOrder: 1500 },
  WELCOME20: { type: "percentage", value: 20, minOrder: 1000 },
};

const CartDrawer = () => {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const { isLoggedIn, addOrder, setIsAuthOpen } = useAuth();
  const { language } = useLanguage();
  const [voucherCode, setVoucherCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedVoucher, setAppliedVoucher] = useState("");

  if (!isCartOpen) return null;

  const applyVoucher = () => {
    const v = VOUCHERS[voucherCode.toUpperCase()];
    if (!v) {
      toast.error("Invalid voucher code");
      return;
    }
    if (totalPrice < v.minOrder) {
      toast.error(`Minimum order ৳${v.minOrder} required`);
      return;
    }
    const d = v.type === "percentage" ? (totalPrice * v.value) / 100 : v.value;
    setDiscount(d);
    setAppliedVoucher(voucherCode.toUpperCase());
    toast.success(`Voucher applied! You save ৳${d}`);
  };

  const finalTotal = totalPrice - discount;

  const handleCheckout = () => {
    if (!isLoggedIn) {
      setIsAuthOpen(true);
      toast.info("Please login to checkout");
      return;
    }
    const order = {
      id: `ORD-${Date.now()}`,
      items: [...items],
      total: finalTotal,
      status: "pending" as const,
      date: new Date().toISOString(),
      address: "Default Address",
      voucher: appliedVoucher || undefined,
      discount: discount || undefined,
    };
    addOrder(order);
    clearCart();
    setDiscount(0);
    setAppliedVoucher("");
    setVoucherCode("");
    setIsCartOpen(false);
    toast.success(`Order ${order.id} placed! 🎉`);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsCartOpen(false)} />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card z-50 shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            {language === "bn" ? "কার্ট" : "Your Cart"} ({items.length})
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-accent rounded-full transition-colors">
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="font-body text-muted-foreground">
                {language === "bn" ? "কার্ট খালি" : "Your cart is empty"}
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-4 p-3 bg-accent/50 rounded-lg">
                <div className="w-16 h-20 rounded bg-muted flex items-center justify-center flex-shrink-0">
                  <ShoppingBag className="w-6 h-6 text-primary/30" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-body text-sm font-medium text-foreground line-clamp-1">
                    {language === "bn" ? item.product.namebn : item.product.name}
                  </h4>
                  <p className="font-body text-sm font-bold text-primary mt-1">৳{item.product.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-body text-sm font-semibold w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} className="p-1 text-muted-foreground hover:text-destructive transition-colors self-start">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-4">
            {/* Voucher */}
            <div className="flex gap-2">
              <input
                type="text"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                placeholder={language === "bn" ? "ভাউচার কোড" : "Voucher code"}
                className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary"
              />
              <button onClick={applyVoucher} className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-body font-semibold hover:opacity-90 transition-opacity">
                {language === "bn" ? "প্রয়োগ" : "Apply"}
              </button>
            </div>
            {appliedVoucher && (
              <p className="text-xs font-body text-green-600">✅ {appliedVoucher} applied — ৳{discount} off</p>
            )}

            <div className="space-y-2">
              <div className="flex justify-between font-body text-sm text-muted-foreground">
                <span>{language === "bn" ? "সাবটোটাল" : "Subtotal"}</span>
                <span>৳{totalPrice}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-body text-sm text-green-600">
                  <span>{language === "bn" ? "ছাড়" : "Discount"}</span>
                  <span>-৳{discount}</span>
                </div>
              )}
              <div className="flex justify-between font-body font-bold text-foreground text-lg pt-2 border-t border-border">
                <span>{language === "bn" ? "মোট" : "Total"}</span>
                <span>৳{finalTotal}</span>
              </div>
            </div>

            <button onClick={() => { setIsCartOpen(false); window.location.href = "/checkout"; }}
              className="w-full py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold brand-glow hover:opacity-90 transition-opacity">
              {language === "bn" ? "চেকআউট" : "Proceed to Checkout"} →
            </button>
            <button onClick={clearCart} className="w-full text-center text-sm font-body text-muted-foreground hover:text-destructive transition-colors">
              {language === "bn" ? "কার্ট খালি করুন" : "Clear Cart"}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
