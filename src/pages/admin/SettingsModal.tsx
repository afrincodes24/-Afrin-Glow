import { useState } from "react";
import { X, Save, Globe, DollarSign } from "lucide-react";
import { toast } from "sonner";

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
    const [settings, setSettings] = useState({
        storeName: "Afrin Glow Boutique",
        currency: "BDT",
        email: "admin@afrin.com",
        theme: "light"
    });

    if (!isOpen) return null;

    const handleSave = () => {
        // In a real app, save to backend/localStorage
        toast.success("Settings saved successfully");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-card w-full max-w-lg rounded-2xl shadow-xl border border-border overflow-hidden">
                <div className="p-6 border-b border-border flex items-center justify-between">
                    <h2 className="text-xl font-display font-bold text-foreground">Store Settings</h2>
                    <button onClick={onClose} className="p-2 hover:bg-accent rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">Store Name</label>
                            <div className="relative">
                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    value={settings.storeName}
                                    onChange={(e) => setSettings(p => ({ ...p, storeName: e.target.value }))}
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">Currency Symbol</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    value={settings.currency}
                                    onChange={(e) => setSettings(p => ({ ...p, currency: e.target.value }))}
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">Admin Email</label>
                            <input
                                value={settings.email}
                                disabled
                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted/50 text-muted-foreground cursor-not-allowed"
                            />
                            <p className="text-xs text-muted-foreground mt-1">To change email, please contact support.</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-border flex justify-end gap-3 bg-muted/5">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl border border-border bg-background hover:bg-accent font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-6 py-2.5 rounded-xl brand-gradient text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                        <Save className="w-4 h-4" />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
