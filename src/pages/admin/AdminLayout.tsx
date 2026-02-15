import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    LayoutDashboard, Package, ShoppingCart, Users, Tag, RotateCcw,
    MessageCircle, Star, LogOut, Menu, X, Bell, Search, Settings
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import SettingsModal from "./SettingsModal";

interface AdminLayoutProps {
    children: React.ReactNode;
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export const AdminLayout = ({ children, activeTab, setActiveTab }: AdminLayoutProps) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const tabs = [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "products", label: "Products", icon: Package },
        { id: "orders", label: "Orders", icon: ShoppingCart },
        { id: "users", label: "Customers", icon: Users },
        { id: "vouchers", label: "Vouchers", icon: Tag },
        { id: "refunds", label: "Refunds", icon: RotateCcw },
        { id: "reviews", label: "Reviews", icon: Star },
        { id: "chat", label: "Messages", icon: MessageCircle },
    ];

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar */}
            <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-300 ease-in-out shadow-2xl
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0
      `}>
                <div className="h-full flex flex-col p-6">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold text-xl">
                                A
                            </div>
                            <h1 className="font-display text-xl font-bold bg-gradient-to-r from-sidebar-primary to-white bg-clip-text text-transparent">
                                Afrin Glow
                            </h1>
                        </div>
                        <button onClick={() => setSidebarOpen(false)} className="md:hidden text-sidebar-foreground/70 hover:text-white">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="mb-6">
                        <p className="text-xs font-bold text-sidebar-foreground/40 uppercase tracking-wider mb-4 px-4">Menu</p>
                        <nav className="space-y-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                                    className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
                    ${activeTab === tab.id
                                            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/20"
                                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"}
                  `}
                                >
                                    <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? "animate-pulse" : "group-hover:scale-110 transition-transform"}`} />
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="mt-auto pt-6 border-t border-sidebar-border/30">
                        <button onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors">
                            <LogOut className="w-5 h-5" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden bg-muted/20">
                {/* Topbar */}
                <header className="h-20 px-8 flex items-center justify-between bg-background/80 backdrop-blur-xl border-b border-border sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 hover:bg-accent rounded-lg text-foreground">
                            <Menu className="w-6 h-6" />
                        </button>
                        <div className="hidden md:flex items-center gap-4 bg-accent/50 rounded-full px-4 py-2 border border-border/50 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all w-96">
                            <Search className="w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search anything..."
                                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted-foreground"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 hover:bg-accent rounded-full text-foreground/70 hover:text-foreground transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-background"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-border">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-foreground leading-none">{user?.name}</p>
                                <p className="text-xs text-muted-foreground">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 rounded-full brand-gradient p-0.5 shadow-lg shadow-primary/20">
                                <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                                    <span className="font-bold text-primary">{user?.name?.charAt(0).toUpperCase()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between mb-8 animate-fade-in">
                            <div>
                                <h2 className="font-display text-3xl font-bold text-foreground capitalize mb-1">
                                    {activeTab} Overview
                                </h2>
                                <p className="text-muted-foreground">Manage your {activeTab} seamlessly</p>
                            </div>
                            <button
                                onClick={() => setIsSettingsOpen(true)}
                                className="p-2 hover:bg-accent rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Settings className="w-5 h-5" />
                            </button>
                        </div>

                        {children}
                    </div>
                </div>
            </main>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden animate-fade-in"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </div>
    );
};
