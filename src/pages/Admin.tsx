import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { AdminLayout } from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import Products from "./admin/Products";
import Orders from "./admin/Orders";
import Users from "./admin/Users";
import Vouchers from "./admin/Vouchers";
import Refunds from "./admin/Refunds";
import Reviews from "./admin/Reviews";
import Chat from "./admin/Chat";

const Admin = () => {
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  // Check admin access (simple: first user or email contains "admin")
  const isAdmin = isLoggedIn && user && (user.email.includes("admin") || user.role === "admin");

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center p-8 bg-card rounded-2xl shadow-lg border border-border max-w-md w-full mx-4">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10 text-destructive" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">Access Denied</h1>
          <p className="font-body text-muted-foreground mb-6">You need administrator privileges to view this page. Please log in with an admin account.</p>
          <button onClick={() => navigate("/")} className="w-full px-6 py-3 rounded-xl brand-gradient text-primary-foreground font-body font-semibold shadow-lg hover:opacity-90 transition-opacity">
            Return to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      <TabContent activeTab={activeTab} />
    </AdminLayout>
  );
};

const TabContent = ({ activeTab }: { activeTab: string }) => {
  // We can need to pass orders to Dashboard if we stick to the component definition
  const { orders } = useAuth();

  switch (activeTab) {
    case "dashboard": return <Dashboard orders={orders} />;
    case "products": return <Products />;
    case "orders": return <Orders />;
    case "users": return <Users />;
    case "vouchers": return <Vouchers />;
    case "refunds": return <Refunds />;
    case "reviews": return <Reviews />;
    case "chat": return <Chat />;
    default: return <Dashboard orders={orders} />;
  }
};

export default Admin;
