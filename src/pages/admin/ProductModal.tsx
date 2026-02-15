import { useState, useEffect } from "react";
import { Product } from "@/types/store";
import { X, Upload, Check, Layout, Tag, DollarSign, Image as ImageIcon, Layers } from "lucide-react";
import { toast } from "sonner";

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (product: Product) => void;
    product?: Product | null;
}

const ProductModal = ({ isOpen, onClose, onSave, product }: ProductModalProps) => {
    const defaultProduct: Product = {
        id: 0,
        sku: "",
        name: "",
        namebn: "",
        price: 0,
        oldPrice: null,
        rating: 0,
        reviews: 0,
        badge: null,
        category: "Skin Care",
        subcategory: "",
        brand: "Afrin Glow",
        color: "",
        images: [],
        description: "",
        descriptionbn: "",
        stock: 0,
        skinType: "",
        sizes: []
    };

    const [formData, setFormData] = useState<Product>(defaultProduct);
    const [activeTab, setActiveTab] = useState<"general" | "pricing" | "attributes" | "media">("general");

    useEffect(() => {
        if (isOpen) {
            if (product) {
                setFormData(product);
            } else {
                setFormData({ ...defaultProduct, id: Date.now(), images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=60"] });
            }
            setActiveTab("general");
        }
    }, [isOpen, product]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.price || !formData.sku) {
            toast.error("Please fill in required fields (Name, SKU, Price)");
            return;
        }
        onSave(formData);
        onClose();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === "price" || name === "stock" || name === "oldPrice" ? Number(value) : value
        }));
    };

    const handleArrayChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: "sizes" | "images") => {
        const value = e.target.value;
        setFormData(prev => ({
            ...prev,
            [field]: value.split(",").map(item => item.trim()).filter(Boolean)
        }));
    };

    if (!isOpen) return null;

    const tabs = [
        { id: "general", label: "General", icon: Layout },
        { id: "pricing", label: "Pricing & Stock", icon: DollarSign },
        { id: "attributes", label: "Attributes", icon: Layers },
        { id: "media", label: "Media", icon: ImageIcon },
    ] as const;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-card w-full max-w-4xl rounded-2xl shadow-xl border border-border overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-6 border-b border-border flex items-center justify-between bg-card z-10">
                    <div>
                        <h2 className="text-xl font-display font-bold text-foreground">
                            {product ? "Edit Product" : "Add New Product"}
                        </h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            {product ? `Editing ${product.name}` : "Create a new product for your store"}
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-accent rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar Tabs */}
                    <div className="w-64 bg-muted/30 border-r border-border p-4 flex-shrink-0 overflow-y-auto hidden md:block">
                        <div className="space-y-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left ${activeTab === tab.id
                                        ? "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20"
                                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                        }`}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8">
                        {/* Mobile Tabs */}
                        <div className="md:hidden flex overflow-x-auto gap-2 mb-6 pb-2 scrollbar-hide">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${activeTab === tab.id
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-accent text-muted-foreground"
                                        }`}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-6 max-w-2xl mx-auto">
                            {activeTab === "general" && (
                                <div className="space-y-6 animate-fade-in">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Product Name (EN) *</label>
                                            <input
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                                placeholder="e.g. Lavender Face Serum"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Product Name (BN)</label>
                                            <input
                                                name="namebn"
                                                value={formData.namebn}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                                placeholder="e.g. ল্যাভেন্ডার ফেস সিরাম"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Description (EN)</label>
                                            <textarea
                                                name="description"
                                                value={formData.description}
                                                onChange={handleChange}
                                                rows={4}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Description (BN)</label>
                                            <textarea
                                                name="descriptionbn"
                                                value={formData.descriptionbn}
                                                onChange={handleChange}
                                                rows={4}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-1">Brand</label>
                                                <input
                                                    name="brand"
                                                    value={formData.brand}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-1">SKU *</label>
                                                <input
                                                    name="sku"
                                                    value={formData.sku}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "pricing" && (
                                <div className="space-y-6 animate-fade-in">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Price (৳) *</label>
                                            <input
                                                type="number"
                                                name="price"
                                                value={formData.price}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-muted-foreground mb-1">Old Price (৳)</label>
                                            <input
                                                type="number"
                                                name="oldPrice"
                                                value={formData.oldPrice || ""}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Stock Quantity *</label>
                                            <input
                                                type="number"
                                                name="stock"
                                                value={formData.stock}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-muted-foreground mb-1">Badge (Optional)</label>
                                            <input
                                                name="badge"
                                                value={formData.badge || ""}
                                                onChange={handleChange}
                                                placeholder="e.g. New Arrival"
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "attributes" && (
                                <div className="space-y-6 animate-fade-in">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Category</label>
                                            <select
                                                name="category"
                                                value={formData.category}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
                                            >
                                                <option value="Skin Care">Skin Care</option>
                                                <option value="Hair Care">Hair Care</option>
                                                <option value="Body Care">Body Care</option>
                                                <option value="Fragrance">Fragrance</option>
                                                <option value="Makeup">Makeup</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Subcategory</label>
                                            <input
                                                name="subcategory"
                                                value={formData.subcategory}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Color</label>
                                            <input
                                                name="color"
                                                value={formData.color}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1">Skin Type</label>
                                            <input
                                                name="skinType"
                                                value={formData.skinType || ""}
                                                onChange={handleChange}
                                                placeholder="e.g. Oily, Dry"
                                                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-1">Sizes (comma separated)</label>
                                        <input
                                            value={formData.sizes?.join(", ") || ""}
                                            onChange={(e) => handleArrayChange(e, "sizes")}
                                            placeholder="e.g. S, M, L or 50ml, 100ml"
                                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            )}

                            {activeTab === "media" && (
                                <div className="space-y-6 animate-fade-in">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">Image URLs (comma separated)</label>
                                        <textarea
                                            value={formData.images.join(", ")}
                                            onChange={(e) => handleArrayChange(e, "images")}
                                            rows={3}
                                            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                            placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                                        />
                                        <p className="text-xs text-muted-foreground mt-2">Paste image URLs separated by commas.</p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        {formData.images.map((img, i) => (
                                            <div key={i} className="aspect-square rounded-xl bg-accent border border-border overflow-hidden relative group">
                                                <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover" />
                                                <button
                                                    onClick={() => setFormData(p => ({ ...p, images: p.images.filter((_, idx) => idx !== i) }))}
                                                    className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ))}
                                        {formData.images.length === 0 && (
                                            <div className="aspect-square rounded-xl bg-accent/50 border-2 border-dashed border-border flex flex-col items-center justify-center text-muted-foreground">
                                                <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                                                <span className="text-xs">No images</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-border flex justify-end gap-3 bg-card z-10">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl border border-border bg-background hover:bg-accent font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-6 py-2.5 rounded-xl brand-gradient text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-primary/20"
                    >
                        <Check className="w-4 h-4" />
                        Save Product
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
