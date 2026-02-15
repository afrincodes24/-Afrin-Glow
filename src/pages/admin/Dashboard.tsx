import { DollarSign, ShoppingCart, TrendingUp, UserPlus } from "lucide-react";
import { Order } from "@/types/store";
import { USERS_KEY } from "@/lib/constants";

interface DashboardProps {
    orders: Order[];
}

const Dashboard = ({ orders }: DashboardProps) => {
    const todayOrders = orders.filter(o => new Date(o.date).toDateString() === new Date().toDateString());
    const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    const stats = [
        { label: "Total Revenue", value: `৳${totalRevenue}`, icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
        { label: "Total Orders", value: orders.length, icon: ShoppingCart, color: "text-primary", bg: "bg-primary/10" },
        { label: "Today's Orders", value: todayOrders.length, icon: TrendingUp, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "Total Users", value: users.length, icon: UserPlus, color: "text-orange-500", bg: "bg-orange-500/10" },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((s, i) => (
                    <div key={s.label}
                        className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                        style={{ animationDelay: `${i * 100}ms` }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${s.bg}`}>
                                <s.icon className={`w-6 h-6 ${s.color}`} />
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${s.bg} ${s.color}`}>
                                +12%
                            </span>
                        </div>
                        <div>
                            <p className="font-body text-sm text-muted-foreground mb-1">{s.label}</p>
                            <h3 className="font-display text-2xl font-bold text-foreground">{s.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-display text-xl font-bold text-foreground">Recent Orders</h3>
                        <button className="text-sm text-primary font-semibold hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {orders.slice(0, 5).map((o, i) => (
                            <div key={o.id}
                                className="flex items-center justify-between p-4 bg-accent/30 hover:bg-accent/60 rounded-xl transition-colors border border-border/50"
                                style={{ animationDelay: `${i * 50}ms` }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                        {o.items[0]?.product.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-body font-semibold text-foreground">{o.id}</p>
                                        <p className="text-xs text-muted-foreground">{new Date(o.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-foreground">৳{o.total}</p>
                                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${o.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                        o.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                        {o.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {orders.length === 0 && <p className="text-muted-foreground text-center py-8">No orders found.</p>}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-2xl border border-border shadow-sm">
                    <h3 className="font-display text-xl font-bold text-foreground mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                        <button className="w-full p-4 bg-card hover:bg-accent hover:text-primary transition-all rounded-xl border border-border text-left flex items-center gap-3 group shadow-sm">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <ShoppingCart className="w-5 h-5" />
                            </div>
                            <span className="font-semibold text-sm">Create New Product</span>
                        </button>
                        <button className="w-full p-4 bg-card hover:bg-accent hover:text-primary transition-all rounded-xl border border-border text-left flex items-center gap-3 group shadow-sm">
                            <div className="p-2 rounded-lg bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                                <UserPlus className="w-5 h-5" />
                            </div>
                            <span className="font-semibold text-sm">Add New Admin</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
