import { useState } from "react";
import { Voucher } from "@/types/store";
import { VOUCHERS_KEY } from "@/lib/constants";
import { toast } from "sonner";
import { Tag, Calendar, DollarSign, Trash2, Power } from "lucide-react";

const Vouchers = () => {
    const [vouchers, setVouchers] = useState<Voucher[]>(() => {
        try { return JSON.parse(localStorage.getItem(VOUCHERS_KEY) || "[]"); } catch { return []; }
    });
    const [form, setForm] = useState({ code: "", type: "percentage" as "percentage" | "fixed", value: 0, minOrder: 0, expiry: "", active: true });

    const addVoucher = () => {
        if (!form.code || !form.value) { toast.error("Fill all fields"); return; }
        const updated = [...vouchers, { ...form, code: form.code.toUpperCase() }];
        setVouchers(updated);
        localStorage.setItem(VOUCHERS_KEY, JSON.stringify(updated));
        setForm({ code: "", type: "percentage", value: 0, minOrder: 0, expiry: "", active: true });
        toast.success("Voucher created!");
    };

    const toggleVoucher = (code: string) => {
        const updated = vouchers.map(v => v.code === code ? { ...v, active: !v.active } : v);
        setVouchers(updated);
        localStorage.setItem(VOUCHERS_KEY, JSON.stringify(updated));
    };

    const deleteVoucher = (code: string) => {
        const updated = vouchers.filter(v => v.code !== code);
        setVouchers(updated);
        localStorage.setItem(VOUCHERS_KEY, JSON.stringify(updated));
        toast.info("Voucher deleted");
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-8 rounded-2xl border border-border shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Tag className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground">Create New Voucher</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Voucher Code</label>
                        <input
                            value={form.code}
                            onChange={e => setForm(p => ({ ...p, code: e.target.value }))}
                            placeholder="e.g. SUMMER25"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all uppercase"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Discount Type</label>
                        <div className="relative">
                            <select
                                value={form.type}
                                onChange={e => setForm(p => ({ ...p, type: e.target.value as "percentage" | "fixed" }))}
                                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 appearance-none pointer-events-auto"
                            >
                                <option value="percentage">Percentage (%)</option>
                                <option value="fixed">Fixed Amount (৳)</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Value</label>
                        <input
                            type="number"
                            value={form.value || ""}
                            onChange={e => setForm(p => ({ ...p, value: Number(e.target.value) }))}
                            placeholder="0"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Min Order Amount</label>
                        <input
                            type="number"
                            value={form.minOrder || ""}
                            onChange={e => setForm(p => ({ ...p, minOrder: Number(e.target.value) }))}
                            placeholder="0"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Expiry Date</label>
                        <input
                            type="date"
                            value={form.expiry}
                            onChange={e => setForm(p => ({ ...p, expiry: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>

                    <div className="flex items-end">
                        <button
                            onClick={addVoucher}
                            className="w-full h-[46px] rounded-xl brand-gradient text-primary-foreground font-bold shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity"
                        >
                            Create Voucher
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {vouchers.map((v) => (
                    <div key={v.code} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden relative group">
                        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                            <button
                                onClick={() => toggleVoucher(v.code)}
                                className={`p-2 rounded-lg ${v.active ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}
                                title={v.active ? "Deactivate" : "Activate"}
                            >
                                <Power className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => deleteVoucher(v.code)}
                                className="p-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
                                title="Delete"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-xl bg-primary/5 border border-primary/10 flex flex-col items-center justify-center text-primary">
                                    <span className="text-xl font-bold">
                                        {v.type === "percentage" ? `${v.value}%` : `৳${v.value}`}
                                    </span>
                                    <span className="text-[10px] uppercase font-bold tracking-wider opacity-70">OFF</span>
                                </div>
                                <div>
                                    <h4 className="font-mono text-xl font-bold text-foreground tracking-wider">{v.code}</h4>
                                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <DollarSign className="w-3 h-3" /> Min ৳{v.minOrder}
                                        </span>
                                        {v.expiry && (
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" /> {new Date(v.expiry).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${v.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                    {v.active ? "Active" : "Inactive"}
                                </span>
                            </div>
                        </div>

                        <div className="bg-accent/30 h-3 w-full relative">
                            <div className="absolute -top-1.5 left-0 w-full flex justify-between px-2">
                                {[...Array(20)].map((_, i) => (
                                    <div key={i} className="w-3 h-3 rounded-full bg-background"></div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
                {vouchers.length === 0 && <p className="col-span-full text-center py-12 text-muted-foreground">No vouchers created yet.</p>}
            </div>
        </div>
    );
};

export default Vouchers;
