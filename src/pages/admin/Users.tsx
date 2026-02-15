import { useState } from "react";
import { USERS_KEY } from "@/lib/constants";
import { toast } from "sonner";
import { Mail, CheckCircle, Ban, Search, Shield } from "lucide-react";

const Users = () => {
    const [users, setUsers] = useState<any[]>(() => {
        try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { return []; }
    });

    const toggleBan = (userId: string) => {
        const updated = users.map(u => u.id === userId ? { ...u, banned: !u.banned } : u);
        setUsers(updated);
        localStorage.setItem(USERS_KEY, JSON.stringify(updated));
        toast.success("User status updated");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        placeholder="Search users..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-sm font-body outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map((u, i) => (
                    <div key={u.id} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group" style={{ animationDelay: `${i * 50}ms` }}>
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 rounded-full brand-gradient p-0.5">
                                <div className="w-full h-full bg-card rounded-full flex items-center justify-center">
                                    <span className="font-display font-bold text-lg text-primary">{u.name.charAt(0).toUpperCase()}</span>
                                </div>
                            </div>
                            <div className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${u.banned ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                                {u.banned ? <Ban className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                                {u.banned ? "Banned" : "Active"}
                            </div>
                        </div>

                        <div className="space-y-1 mb-6">
                            <h3 className="font-display font-bold text-lg text-foreground">{u.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Mail className="w-4 h-4" />
                                {u.email}
                            </div>
                            {u.email.includes("admin") && (
                                <div className="flex items-center gap-2 text-xs font-bold text-primary mt-2 bg-primary/10 px-2 py-1 rounded w-fit">
                                    <Shield className="w-3 h-3" />
                                    Administrator
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border">
                            <span className="text-xs text-muted-foreground">ID: {u.id.substring(0, 8)}...</span>
                            <button
                                onClick={() => toggleBan(u.id)}
                                className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${u.banned
                                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                                        : "bg-red-100 text-red-700 hover:bg-red-200"
                                    }`}
                            >
                                {u.banned ? "Reactivate User" : "Ban User"}
                            </button>
                        </div>
                    </div>
                ))}
                {users.length === 0 && <p className="text-center col-span-full py-12 text-muted-foreground">No users found.</p>}
            </div>
        </div>
    );
};

export default Users;
