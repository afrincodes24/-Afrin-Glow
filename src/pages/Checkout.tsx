import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, MapPin, Truck, CreditCard, Check, Smartphone } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { toast } from "sonner";

const steps = [
  { key: "address", icon: MapPin },
  { key: "shipping", icon: Truck },
  { key: "payment", icon: CreditCard },
  { key: "confirm", icon: Check },
];

const Checkout = () => {
  const { language } = useLanguage();
  const { items, totalPrice, clearCart } = useCart();
  const { isLoggedIn, addOrder, setIsAuthOpen, user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const [address, setAddress] = useState({ name: "", phone: "", street: "", city: "", area: "", note: "" });
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [bkashNumber, setBkashNumber] = useState("");
  const [bkashTxn, setBkashTxn] = useState("");

  const shippingCost = shippingMethod === "express" ? 150 : shippingMethod === "standard" ? 80 : 0;
  const finalTotal = totalPrice + shippingCost;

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

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="font-display text-2xl text-foreground mb-4">{language === "bn" ? "কার্ট খালি" : "Cart is Empty"}</h1>
          <button onClick={() => navigate("/products")} className="px-6 py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold">
            {language === "bn" ? "শপিং করুন" : "Start Shopping"}
          </button>
        </div>
        <CartDrawer />
        <AuthModal />
      </div>
    );
  }

  const handlePlaceOrder = () => {
    if (!address.name || !address.phone || !address.street || !address.city) {
      toast.error("Please fill in all address fields");
      setStep(0);
      return;
    }
    if (!paymentMethod) {
      toast.error("Please select a payment method");
      setStep(2);
      return;
    }

    const order = {
      id: `ORD-${Date.now()}`,
      userId: user?.id,
      items: [...items],
      total: finalTotal,
      status: "pending" as const,
      date: new Date().toISOString(),
      address: `${address.name}, ${address.street}, ${address.area}, ${address.city}`,
      shippingMethod,
      paymentMethod,
    };
    addOrder(order);
    clearCart();
    toast.success(`Order ${order.id} placed! 🎉`);
    navigate("/orders");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8 max-w-4xl">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-foreground mb-6">
          <ChevronLeft className="w-4 h-4" /> {language === "bn" ? "পিছনে" : "Back"}
        </button>

        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <button onClick={() => i <= step && setStep(i)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${i <= step ? "brand-gradient text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                <s.icon className="w-5 h-5" />
              </button>
              {i < steps.length - 1 && <div className={`w-8 md:w-16 h-0.5 ${i < step ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            {/* Step 0: Address */}
            {step === 0 && (
              <div className="bg-card p-6 rounded-xl border border-border space-y-4">
                <h2 className="font-display text-xl font-bold text-foreground">{language === "bn" ? "ডেলিভারি ঠিকানা" : "Delivery Address"}</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <input value={address.name} onChange={e => setAddress(p => ({...p, name: e.target.value}))} placeholder={language === "bn" ? "নাম" : "Full Name"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                  <input value={address.phone} onChange={e => setAddress(p => ({...p, phone: e.target.value}))} placeholder={language === "bn" ? "ফোন" : "Phone Number"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                </div>
                <input value={address.street} onChange={e => setAddress(p => ({...p, street: e.target.value}))} placeholder={language === "bn" ? "ঠিকানা" : "Street Address"}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                <div className="grid md:grid-cols-2 gap-4">
                  <input value={address.city} onChange={e => setAddress(p => ({...p, city: e.target.value}))} placeholder={language === "bn" ? "শহর" : "City"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                  <input value={address.area} onChange={e => setAddress(p => ({...p, area: e.target.value}))} placeholder={language === "bn" ? "এলাকা" : "Area/Zone"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                </div>
                <textarea value={address.note} onChange={e => setAddress(p => ({...p, note: e.target.value}))} placeholder={language === "bn" ? "নোট (ঐচ্ছিক)" : "Delivery Note (optional)"}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary resize-none h-20" />
                <button onClick={() => { if (!address.name || !address.phone || !address.street || !address.city) { toast.error("Fill required fields"); return; } setStep(1); }}
                  className="w-full py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold hover:opacity-90 transition-opacity">
                  {language === "bn" ? "পরবর্তী" : "Continue to Shipping"} →
                </button>
              </div>
            )}

            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="bg-card p-6 rounded-xl border border-border space-y-4">
                <h2 className="font-display text-xl font-bold text-foreground">{language === "bn" ? "শিপিং" : "Shipping Method"}</h2>
                {[
                  { id: "standard", label: language === "bn" ? "স্ট্যান্ডার্ড (৩-৫ দিন)" : "Standard (3-5 days)", cost: 80 },
                  { id: "express", label: language === "bn" ? "এক্সপ্রেস (১-২ দিন)" : "Express (1-2 days)", cost: 150 },
                  { id: "free", label: language === "bn" ? "ফ্রি শিপিং (৫-৭ দিন)" : "Free Shipping (5-7 days)", cost: 0, disabled: totalPrice < 2000 },
                ].map(m => (
                  <label key={m.id} className={`flex items-center justify-between p-4 rounded-lg border transition-colors cursor-pointer ${shippingMethod === m.id ? "border-primary bg-accent" : "border-border hover:border-primary"} ${m.disabled ? "opacity-50 pointer-events-none" : ""}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" checked={shippingMethod === m.id} onChange={() => setShippingMethod(m.id)} className="accent-primary" />
                      <span className="font-body text-sm text-foreground">{m.label}</span>
                    </div>
                    <span className="font-body font-semibold text-sm">৳{m.cost}</span>
                  </label>
                ))}
                <button onClick={() => setStep(2)}
                  className="w-full py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold hover:opacity-90 transition-opacity">
                  {language === "bn" ? "পেমেন্টে যান" : "Continue to Payment"} →
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="bg-card p-6 rounded-xl border border-border space-y-4">
                <h2 className="font-display text-xl font-bold text-foreground">{language === "bn" ? "পেমেন্ট" : "Payment Method"}</h2>
                {[
                  { id: "cod", label: language === "bn" ? "ক্যাশ অন ডেলিভারি" : "Cash on Delivery", icon: "💵" },
                  { id: "bkash", label: "bKash", icon: "📱" },
                  { id: "nagad", label: "Nagad", icon: "📱" },
                  { id: "card", label: language === "bn" ? "কার্ড (SSLCommerz)" : "Card (SSLCommerz)", icon: "💳" },
                ].map(m => (
                  <label key={m.id} className={`flex items-center gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${paymentMethod === m.id ? "border-primary bg-accent" : "border-border hover:border-primary"}`}>
                    <input type="radio" name="payment" checked={paymentMethod === m.id} onChange={() => setPaymentMethod(m.id)} className="accent-primary" />
                    <span className="text-xl">{m.icon}</span>
                    <span className="font-body text-sm text-foreground">{m.label}</span>
                  </label>
                ))}

                {(paymentMethod === "bkash" || paymentMethod === "nagad") && (
                  <div className="p-4 bg-accent rounded-lg space-y-3">
                    <p className="font-body text-sm text-foreground">
                      <Smartphone className="w-4 h-4 inline mr-1" />
                      {language === "bn" ? `${paymentMethod === "bkash" ? "bKash" : "Nagad"} নম্বরে ৳${finalTotal} পাঠান: 01XXXXXXXXX` : `Send ৳${finalTotal} to ${paymentMethod === "bkash" ? "bKash" : "Nagad"}: 01XXXXXXXXX`}
                    </p>
                    <input value={bkashNumber} onChange={e => setBkashNumber(e.target.value)}
                      placeholder={language === "bn" ? "আপনার নম্বর" : "Your Number"}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                    <input value={bkashTxn} onChange={e => setBkashTxn(e.target.value)}
                      placeholder={language === "bn" ? "ট্রানজেকশন আইডি" : "Transaction ID"}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                  </div>
                )}

                {paymentMethod === "card" && (
                  <div className="p-4 bg-accent rounded-lg text-center">
                    <p className="font-body text-sm text-muted-foreground">
                      {language === "bn" ? "SSLCommerz পেমেন্ট গেটওয়ে (ডেমো)" : "SSLCommerz Payment Gateway (Demo)"}
                    </p>
                    <div className="mt-3 space-y-2">
                      <input placeholder="Card Number" className="w-full px-4 py-2 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                      <div className="grid grid-cols-2 gap-2">
                        <input placeholder="MM/YY" className="px-4 py-2 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                        <input placeholder="CVV" className="px-4 py-2 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                      </div>
                    </div>
                  </div>
                )}

                <button onClick={() => { if (!paymentMethod) { toast.error("Select payment method"); return; } setStep(3); }}
                  className="w-full py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold hover:opacity-90 transition-opacity">
                  {language === "bn" ? "অর্ডার নিশ্চিত করুন" : "Review Order"} →
                </button>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div className="bg-card p-6 rounded-xl border border-border space-y-6">
                <h2 className="font-display text-xl font-bold text-foreground">{language === "bn" ? "অর্ডার সারাংশ" : "Order Summary"}</h2>
                <div className="space-y-2 text-sm font-body">
                  <p className="text-foreground font-semibold">{address.name} · {address.phone}</p>
                  <p className="text-muted-foreground">{address.street}, {address.area}, {address.city}</p>
                  <p className="text-muted-foreground">{language === "bn" ? "শিপিং:" : "Shipping:"} {shippingMethod} (৳{shippingCost})</p>
                  <p className="text-muted-foreground">{language === "bn" ? "পেমেন্ট:" : "Payment:"} {paymentMethod.toUpperCase()}</p>
                </div>
                <div className="space-y-2">
                  {items.map(item => (
                    <div key={item.product.id} className="flex justify-between text-sm font-body">
                      <span className="text-foreground">{language === "bn" ? item.product.namebn : item.product.name} × {item.quantity}</span>
                      <span className="text-foreground font-semibold">৳{item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-border flex justify-between font-body font-bold text-lg text-foreground">
                  <span>{language === "bn" ? "মোট" : "Total"}</span>
                  <span>৳{finalTotal}</span>
                </div>
                <button onClick={handlePlaceOrder}
                  className="w-full py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold brand-glow hover:opacity-90 transition-opacity">
                  {language === "bn" ? "অর্ডার দিন" : "Place Order"} 🎉
                </button>
              </div>
            )}
          </div>

          {/* Order sidebar */}
          <div className="bg-card p-6 rounded-xl border border-border h-fit sticky top-24">
            <h3 className="font-display text-lg font-bold text-foreground mb-4">{language === "bn" ? "অর্ডার" : "Your Order"}</h3>
            <div className="space-y-3 mb-4">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between text-sm font-body">
                  <span className="text-muted-foreground line-clamp-1 flex-1">{language === "bn" ? item.product.namebn : item.product.name} ×{item.quantity}</span>
                  <span className="text-foreground font-semibold ml-2">৳{item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2">
              <div className="flex justify-between text-sm font-body text-muted-foreground">
                <span>{language === "bn" ? "সাবটোটাল" : "Subtotal"}</span>
                <span>৳{totalPrice}</span>
              </div>
              <div className="flex justify-between text-sm font-body text-muted-foreground">
                <span>{language === "bn" ? "শিপিং" : "Shipping"}</span>
                <span>৳{shippingCost}</span>
              </div>
              <div className="flex justify-between font-body font-bold text-foreground pt-2 border-t border-border">
                <span>{language === "bn" ? "মোট" : "Total"}</span>
                <span>৳{finalTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default Checkout;
