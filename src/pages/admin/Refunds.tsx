import { useState } from "react";
import { Order } from "@/types/store";
import { ORDERS_KEY } from "@/lib/constants";
import { toast } from "sonner";
import { AlertTriangle, Check, X } from "lucide-react";

const Refunds = () => {
    const [orders, setOrders] = useState<Order[]>(() => {
        try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch { return []; }
    });

    const refundOrders = orders.filter(o => o.refundRequest);

    const handleRefund = (orderId: string, action: "approved" | "rejected", note: string) => {
        const updated = orders.map(o => {
            if (o.id === orderId && o.refundRequest) {
                return {
                    ...o,
                    status: action === "approved" ? "refunded" as const : o.status,
                    refundRequest: { ...o.refundRequest, status: action, adminNote: note }
                };
            }
            return o;
        });
        setOrders(updated);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
        toast.success(`Refund ${action}`);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {refundOrders.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-2xl border border-border">
                    <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-medium text-foreground">No Refund Requests</h3>
                    <p className="text-muted-foreground">Requests for refunds will appear here.</p>
                </div>
            ) : refundOrders.map(o => (
                <div key={o.id} className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                            <div className="flex items-center gap-3">
                                <h4 className="font-display font-bold text-lg text-foreground">{o.id}</h4>
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize 
                  ${o.refundRequest?.status === "approved" ? "bg-green-100 text-green-700" :
                                        o.refundRequest?.status === "rejected" ? "bg-red-100 text-red-700" :
                                            "bg-yellow-100 text-yellow-700 animate-pulse"}`}>
                                    {o.refundRequest?.status}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">Requested on {new Date(o.date).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-muted-foreground">Refund Amount</p>
                            <p className="font-display font-bold text-2xl text-foreground">৳{o.total}</p>
                        </div>
                    </div>

                    <div className="bg-accent/30 p-4 rounded-xl border border-border/50 mb-6">
                        <h5 className="text-sm font-bold text-foreground mb-2">Reason for Refund</h5>
                        <p className="text-sm text-muted-foreground italic">"{o.refundRequest?.reason}"</p>
                    </div>

                    {o.refundRequest?.status === "pending" && (
                        <div className="flex gap-3">
                            <button
                                onClick={() => handleRefund(o.id, "approved", "Approved by admin")}
                                className="flex-1 py-3 rounded-xl bg-green-500 text-white font-bold text-sm hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                            >
                                <Check className="w-4 h-4" /> Approve Refund
                            </button>
                            <button
                                onClick={() => handleRefund(o.id, "rejected", "Rejected by admin")}
                                className="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                            >
                                <X className="w-4 h-4" /> Reject Request
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Refunds;
