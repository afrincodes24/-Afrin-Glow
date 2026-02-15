import { useState } from "react";
import { Order } from "@/types/store";
import { ORDERS_KEY } from "@/lib/constants";
import { toast } from "sonner";
import { Check, Truck, Package, Clock, XCircle, ChevronDown, MapPin, Box } from "lucide-react";

const Orders = () => {
    const [orders, setOrders] = useState<Order[]>(() => {
        try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch { return []; }
    });

    const updateStatus = (orderId: string, status: string) => {
        const updated = orders.map(o => o.id === orderId ? { ...o, status: status as Order["status"] } : o);
        setOrders(updated);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
        toast.success(`Order ${orderId} updated to ${status}`);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'processing': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'shipped': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'refunded': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending': return Clock;
            case 'processing': return Package;
            case 'shipped': return Truck;
            case 'delivered': return Check;
            case 'refunded': return XCircle;
            default: return Clock;
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="grid gap-6">
                {orders.length === 0 ? (
                    <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                        <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium text-foreground">No orders yet</h3>
                        <p className="text-muted-foreground">When you receive orders, they will appear here.</p>
                    </div>
                ) : orders.map((o) => {
                    const StatusIcon = getStatusIcon(o.status);
                    return (
                        <div key={o.id} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden group">
                            <div className="p-6">
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-xl border ${getStatusColor(o.status)}`}>
                                            <StatusIcon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <h4 className="font-display font-bold text-lg text-foreground">{o.id}</h4>
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize border ${getStatusColor(o.status)}`}>
                                                    {o.status}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground flex items-center gap-2">
                                                <Clock className="w-3.5 h-3.5" />
                                                {new Date(o.date).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="text-right mr-4">
                                            <p className="text-sm text-muted-foreground">Total Amount</p>
                                            <p className="font-display font-bold text-2xl text-foreground">৳{o.total}</p>
                                        </div>
                                        <div className="relative">
                                            <select
                                                value={o.status}
                                                onChange={e => updateStatus(o.id, e.target.value)}
                                                className="appearance-none pl-4 pr-10 py-2.5 rounded-xl border border-border bg-background text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer hover:bg-accent transition-colors"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="processing">Processing</option>
                                                <option value="shipped">Shipped</option>
                                                <option value="delivered">Delivered</option>
                                                <option value="refunded">Refunded</option>
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-accent/30 rounded-xl p-4 border border-border/50">
                                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                                        <Box className="w-4 h-4" />
                                        Items ({o.items.length})
                                    </div>
                                    <div className="space-y-2">
                                        {o.items.map((item, idx) => (
                                            <div key={idx} className="flex justify-between text-sm py-1 border-b border-border/40 last:border-0 border-dashed">
                                                <span className="text-muted-foreground">
                                                    <span className="text-foreground font-medium">{item.quantity}x</span> {item.product.name}
                                                </span>
                                                <span className="font-medium text-foreground">৳{item.product.price * item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {o.address && (
                                        <div className="mt-4 pt-3 border-t border-border/50 flex items-start gap-2 text-sm text-muted-foreground">
                                            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                                            {o.address}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Orders;
