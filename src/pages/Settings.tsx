import { useState, useEffect } from "react";
import { User as UserIcon, Mail, Phone, MapPin, Plus, Trash2, Save, ChevronLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  area: string;
  isDefault: boolean;
}

const ADDRESSES_KEY = "afrin_glow_addresses";

const getAddresses = (userId: string): Address[] => {
  try {
    const all = JSON.parse(localStorage.getItem(ADDRESSES_KEY) || "{}");
    return all[userId] || [];
  } catch { return []; }
};

const saveAddresses = (userId: string, addresses: Address[]) => {
  const all = JSON.parse(localStorage.getItem(ADDRESSES_KEY) || "{}");
  all[userId] = addresses;
  localStorage.setItem(ADDRESSES_KEY, JSON.stringify(all));
};

const Settings = () => {
  const { language } = useLanguage();
  const { user, isLoggedIn, setIsAuthOpen, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<"profile" | "addresses">(
    location.hash === "#addresses" ? "addresses" : "profile"
  );

  // Profile state
  const [profileName, setProfileName] = useState(user?.name || "");
  const [profilePhone, setProfilePhone] = useState(user?.phone || "");

  // Address state
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, "id" | "isDefault">>({
    label: "Home", name: "", phone: "", street: "", city: "", area: ""
  });

  useEffect(() => {
    if (user) {
      setAddresses(getAddresses(user.id));
      setProfileName(user.name);
      setProfilePhone(user.phone || "");
    }
  }, [user]);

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

  const handleSaveProfile = () => {
    // Update user in localStorage
    const users = JSON.parse(localStorage.getItem("afrin_glow_users") || "[]");
    const updated = users.map((u: any) =>
      u.id === user.id ? { ...u, name: profileName, phone: profilePhone } : u
    );
    localStorage.setItem("afrin_glow_users", JSON.stringify(updated));
    // Update session
    const session = JSON.parse(localStorage.getItem("afrin_glow_session") || "{}");
    session.name = profileName;
    session.phone = profilePhone;
    localStorage.setItem("afrin_glow_session", JSON.stringify(session));
    toast.success(language === "bn" ? "প্রোফাইল আপডেট হয়েছে!" : "Profile updated!");
    // Force page reload to reflect changes
    window.location.reload();
  };

  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.phone || !newAddress.street || !newAddress.city) {
      toast.error(language === "bn" ? "সব ফিল্ড পূরণ করুন" : "Fill all required fields");
      return;
    }
    const addr: Address = {
      ...newAddress,
      id: crypto.randomUUID(),
      isDefault: addresses.length === 0,
    };
    const updated = [...addresses, addr];
    setAddresses(updated);
    saveAddresses(user.id, updated);
    setShowAddForm(false);
    setNewAddress({ label: "Home", name: "", phone: "", street: "", city: "", area: "" });
    toast.success(language === "bn" ? "ঠিকানা যোগ হয়েছে!" : "Address added!");
  };

  const handleDeleteAddress = (id: string) => {
    const updated = addresses.filter(a => a.id !== id);
    if (updated.length > 0 && !updated.some(a => a.isDefault)) {
      updated[0].isDefault = true;
    }
    setAddresses(updated);
    saveAddresses(user.id, updated);
    toast.info(language === "bn" ? "ঠিকানা মুছে ফেলা হয়েছে" : "Address removed");
  };

  const handleSetDefault = (id: string) => {
    const updated = addresses.map(a => ({ ...a, isDefault: a.id === id }));
    setAddresses(updated);
    saveAddresses(user.id, updated);
    toast.success(language === "bn" ? "ডিফল্ট ঠিকানা সেট হয়েছে" : "Default address set");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 md:px-6 py-8 max-w-3xl">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-foreground mb-6">
          <ChevronLeft className="w-4 h-4" /> {language === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}
        </button>

        <h1 className="font-display text-3xl font-bold text-foreground mb-6">
          {language === "bn" ? "সেটিংস" : "Settings"}
        </h1>

        {/* Tabs */}
        <div className="flex mb-6 bg-accent rounded-full p-1 w-fit">
          <button onClick={() => setActiveTab("profile")}
            className={`px-5 py-2 rounded-full text-sm font-body font-semibold transition-colors ${activeTab === "profile" ? "brand-gradient text-primary-foreground" : "text-muted-foreground"}`}>
            <UserIcon className="w-4 h-4 inline mr-1" /> {language === "bn" ? "প্রোফাইল" : "Profile"}
          </button>
          <button onClick={() => setActiveTab("addresses")}
            className={`px-5 py-2 rounded-full text-sm font-body font-semibold transition-colors ${activeTab === "addresses" ? "brand-gradient text-primary-foreground" : "text-muted-foreground"}`}>
            <MapPin className="w-4 h-4 inline mr-1" /> {language === "bn" ? "ঠিকানা" : "Addresses"}
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-full brand-gradient flex items-center justify-center text-primary-foreground font-display text-2xl font-bold">
                {profileName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-body font-semibold text-foreground">{profileName}</p>
                <p className="font-body text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-body text-sm text-muted-foreground mb-1 block">{language === "bn" ? "নাম" : "Full Name"}</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={profileName} onChange={e => setProfileName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="font-body text-sm text-muted-foreground mb-1 block">{language === "bn" ? "ইমেইল" : "Email"}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={user.email} disabled
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-muted text-sm font-body text-muted-foreground cursor-not-allowed" />
                </div>
              </div>
              <div>
                <label className="font-body text-sm text-muted-foreground mb-1 block">{language === "bn" ? "ফোন" : "Phone"}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={profilePhone} onChange={e => setProfilePhone(e.target.value)} placeholder="01XXXXXXXXX"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                </div>
              </div>
            </div>

            <button onClick={handleSaveProfile}
              className="px-6 py-3 rounded-full brand-gradient text-primary-foreground font-body font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
              <Save className="w-4 h-4" /> {language === "bn" ? "সংরক্ষণ করুন" : "Save Changes"}
            </button>

            <div className="pt-4 border-t border-border">
              <button onClick={() => { logout(); navigate("/"); }}
                className="px-6 py-3 rounded-full border-2 border-destructive text-destructive font-body font-semibold hover:bg-destructive hover:text-destructive-foreground transition-colors">
                {language === "bn" ? "লগআউট" : "Logout"}
              </button>
            </div>
          </div>
        )}

        {/* Addresses Tab */}
        {activeTab === "addresses" && (
          <div className="space-y-4">
            {addresses.map(addr => (
              <div key={addr.id} className={`bg-card rounded-xl border p-5 ${addr.isDefault ? "border-primary" : "border-border"}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-body text-xs font-semibold px-2 py-0.5 rounded-full bg-accent text-accent-foreground">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="font-body text-xs font-semibold px-2 py-0.5 rounded-full bg-primary text-primary-foreground">
                        {language === "bn" ? "ডিফল্ট" : "Default"}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {!addr.isDefault && (
                      <button onClick={() => handleSetDefault(addr.id)} className="text-xs font-body text-primary hover:text-secondary">
                        {language === "bn" ? "ডিফল্ট করুন" : "Set Default"}
                      </button>
                    )}
                    <button onClick={() => handleDeleteAddress(addr.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="font-body text-sm font-semibold text-foreground">{addr.name}</p>
                <p className="font-body text-sm text-muted-foreground">{addr.phone}</p>
                <p className="font-body text-sm text-muted-foreground">{addr.street}, {addr.area}, {addr.city}</p>
              </div>
            ))}

            {!showAddForm ? (
              <button onClick={() => setShowAddForm(true)}
                className="w-full py-4 rounded-xl border-2 border-dashed border-border text-muted-foreground font-body text-sm hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> {language === "bn" ? "নতুন ঠিকানা যোগ করুন" : "Add New Address"}
              </button>
            ) : (
              <div className="bg-card rounded-xl border border-border p-5 space-y-4">
                <h3 className="font-display text-lg font-bold text-foreground">{language === "bn" ? "নতুন ঠিকানা" : "New Address"}</h3>
                <div className="flex gap-2">
                  {["Home", "Office", "Other"].map(l => (
                    <button key={l} onClick={() => setNewAddress(p => ({ ...p, label: l }))}
                      className={`px-3 py-1 rounded-full text-xs font-body font-semibold transition-colors ${newAddress.label === l ? "brand-gradient text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
                      {l}
                    </button>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <input value={newAddress.name} onChange={e => setNewAddress(p => ({ ...p, name: e.target.value }))}
                    placeholder={language === "bn" ? "নাম" : "Full Name"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                  <input value={newAddress.phone} onChange={e => setNewAddress(p => ({ ...p, phone: e.target.value }))}
                    placeholder={language === "bn" ? "ফোন" : "Phone"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                </div>
                <input value={newAddress.street} onChange={e => setNewAddress(p => ({ ...p, street: e.target.value }))}
                  placeholder={language === "bn" ? "ঠিকানা" : "Street Address"}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                <div className="grid md:grid-cols-2 gap-3">
                  <input value={newAddress.city} onChange={e => setNewAddress(p => ({ ...p, city: e.target.value }))}
                    placeholder={language === "bn" ? "শহর" : "City"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                  <input value={newAddress.area} onChange={e => setNewAddress(p => ({ ...p, area: e.target.value }))}
                    placeholder={language === "bn" ? "এলাকা" : "Area"}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm font-body outline-none focus:border-primary" />
                </div>
                <div className="flex gap-2">
                  <button onClick={handleAddAddress}
                    className="px-5 py-2 rounded-full brand-gradient text-primary-foreground text-sm font-body font-semibold hover:opacity-90">
                    {language === "bn" ? "সংরক্ষণ" : "Save Address"}
                  </button>
                  <button onClick={() => setShowAddForm(false)}
                    className="px-5 py-2 rounded-full border border-border text-sm font-body text-muted-foreground hover:text-foreground">
                    {language === "bn" ? "বাতিল" : "Cancel"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default Settings;
