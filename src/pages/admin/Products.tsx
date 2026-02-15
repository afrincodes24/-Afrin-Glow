import { useState, useEffect } from "react";
import { AlertTriangle, Search, Plus, Filter, Trash2, Edit, X, RefreshCw } from "lucide-react";
import { allProducts } from "@/data/products";
import { Product } from "@/types/store";
import { PRODUCTS_KEY } from "@/lib/constants";
import { toast } from "sonner";
import ProductModal from "./ProductModal";

const Products = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Filters
    const [filterCategory, setFilterCategory] = useState("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [stockFilter, setStockFilter] = useState("all"); // all, instock, lowstock, outofstock

    // Load products from localStorage or seed
    useEffect(() => {
        const stored = localStorage.getItem(PRODUCTS_KEY);
        if (stored) {
            setProducts(JSON.parse(stored));
        } else {
            setProducts(allProducts);
            localStorage.setItem(PRODUCTS_KEY, JSON.stringify(allProducts));
        }
    }, []);

    // Persist changes
    const saveProducts = (newProducts: Product[]) => {
        setProducts(newProducts);
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(newProducts));
    };

    const handleSaveProduct = (product: Product) => {
        if (editingProduct) {
            const updated = products.map(p => p.id === product.id ? product : p);
            saveProducts(updated);
            toast.success("Product updated successfully");
        } else {
            saveProducts([product, ...products]);
            toast.success("Product added successfully");
        }
        setEditingProduct(null);
    };

    const handleDeleteProduct = (id: number) => {
        if (confirm("Are you sure you want to delete this product?")) {
            const updated = products.filter(p => p.id !== id);
            saveProducts(updated);
            toast.success("Product deleted successfully");
        }
    };

    const handleEditClick = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleAddClick = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const resetFilters = () => {
        setFilterCategory("All");
        setMinPrice("");
        setMaxPrice("");
        setStockFilter("all");
    };

    const filtered = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.sku.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = filterCategory === "All" || p.category === filterCategory;

        const price = p.price;
        const matchesMinPrice = minPrice === "" || price >= Number(minPrice);
        const matchesMaxPrice = maxPrice === "" || price <= Number(maxPrice);

        let matchesStock = true;
        if (stockFilter === "instock") matchesStock = p.stock > 0;
        if (stockFilter === "lowstock") matchesStock = p.stock > 0 && p.stock < 10;
        if (stockFilter === "outofstock") matchesStock = p.stock === 0;

        return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice && matchesStock;
    });

    const uniqueCategories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

    return (
        <div className="space-y-6 animate-fade-in relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-sm font-body outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                    />
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-card hover:bg-accent text-sm font-medium transition-colors shadow-sm ${isFilterOpen ? 'ring-2 ring-primary/20' : ''}`}
                    >
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                    <button
                        onClick={handleAddClick}
                        className="flex items-center gap-2 px-4 py-3 rounded-xl brand-gradient text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
                    >
                        <Plus className="w-4 h-4" />
                        Add Product
                    </button>
                </div>
            </div>

            {/* Filter Panel */}
            {isFilterOpen && (
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm animate-fade-in">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-foreground">Filter Products</h3>
                        <button onClick={resetFilters} className="text-xs text-primary hover:underline flex items-center gap-1">
                            <RefreshCw className="w-3 h-3" /> Reset
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Category</label>
                            <select
                                value={filterCategory}
                                onChange={e => setFilterCategory(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                            >
                                {uniqueCategories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Stock Status</label>
                            <select
                                value={stockFilter}
                                onChange={e => setStockFilter(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                            >
                                <option value="all">All</option>
                                <option value="instock">In Stock</option>
                                <option value="lowstock">Low Stock (&lt; 10)</option>
                                <option value="outofstock">Out of Stock</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Min Price</label>
                            <input
                                type="number"
                                value={minPrice}
                                onChange={e => setMinPrice(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                placeholder="0"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Max Price</label>
                            <input
                                type="number"
                                value={maxPrice}
                                onChange={e => setMaxPrice(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                placeholder="Any"
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm font-body">
                        <thead>
                            <tr className="border-b border-border bg-muted/30">
                                <th className="text-left p-5 text-muted-foreground font-semibold">Product Details</th>
                                <th className="text-left p-5 text-muted-foreground font-semibold">Category</th>
                                <th className="text-right p-5 text-muted-foreground font-semibold">Price</th>
                                <th className="text-right p-5 text-muted-foreground font-semibold">Stock</th>
                                <th className="text-right p-5 text-muted-foreground font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((p, i) => (
                                <tr key={p.id}
                                    className="border-b border-border hover:bg-accent/30 transition-colors group"
                                    style={{ animationDelay: `${i * 30}ms` }}
                                >
                                    <td className="p-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex items-center justify-center text-xs text-muted-foreground border border-border">
                                                {p.images[0] ? (
                                                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                                                ) : "IMG"}
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground">{p.name}</p>
                                                <p className="text-xs text-muted-foreground">SKU: {p.sku}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-5 text-muted-foreground">
                                        <div className="flex flex-col">
                                            <span className="px-2 py-1 rounded-md bg-accent text-foreground text-xs font-medium w-fit">
                                                {p.category}
                                            </span>
                                            {p.subcategory && <span className="text-[10px] mt-1 opacity-70">{p.subcategory}</span>}
                                        </div>
                                    </td>
                                    <td className="p-5 text-right font-bold text-foreground">
                                        ৳{p.price}
                                        {p.oldPrice && <span className="block text-xs font-normal text-muted-foreground line-through">৳{p.oldPrice}</span>}
                                    </td>
                                    <td className="p-5 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.stock < 10 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                                                {p.stock} in stock
                                            </span>
                                            {p.stock < 10 && <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />}
                                        </div>
                                    </td>
                                    <td className="p-5 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleEditClick(p)}
                                                className="p-2 hover:bg-primary/10 rounded-full text-primary transition-colors"
                                                title="Edit"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProduct(p.id)}
                                                className="p-2 hover:bg-destructive/10 rounded-full text-destructive transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && (
                    <div className="p-12 text-center text-muted-foreground">
                        <p>No products found matching your search.</p>
                        <button onClick={resetFilters} className="text-primary hover:underline mt-2 text-sm">Clear Filters</button>
                    </div>
                )}
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingProduct(null);
                }}
                onSave={handleSaveProduct}
                product={editingProduct}
            />
        </div>
    );
};

export default Products;
