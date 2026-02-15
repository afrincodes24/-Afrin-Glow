import { useState } from "react";
import { Review } from "@/types/store";
import { REVIEWS_KEY } from "@/lib/constants";
import { toast } from "sonner";
import { Star, ThumbsUp, Trash2, CheckCircle, MessageSquare } from "lucide-react";
import { allProducts } from "@/data/products";

const Reviews = () => {
    const [reviews, setReviews] = useState<Review[]>(() => {
        try { return JSON.parse(localStorage.getItem(REVIEWS_KEY) || "[]"); } catch { return []; }
    });

    const toggleApproval = (reviewId: string) => {
        const updated = reviews.map(r => r.id === reviewId ? { ...r, approved: !r.approved } : r);
        setReviews(updated);
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
        toast.success("Review status updated");
    };

    const deleteReview = (reviewId: string) => {
        const updated = reviews.filter(r => r.id !== reviewId);
        setReviews(updated);
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
        toast.info("Review deleted");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="grid gap-6 md:grid-cols-2">
                {reviews.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                        <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium text-foreground">No reviews yet</h3>
                        <p className="text-muted-foreground">Customer reviews will appear here.</p>
                    </div>
                ) : reviews.map((r, i) => {
                    const product = allProducts.find(p => p.id === r.productId);
                    return (
                        <div key={r.id} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group" style={{ animationDelay: `${i * 50}ms` }}>
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full brand-gradient flex items-center justify-center text-primary-foreground font-bold">
                                        {r.userName.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-foreground">{r.userName}</h4>
                                        <p className="text-xs text-muted-foreground">{new Date(r.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <Star key={s} className={`w-4 h-4 ${s <= r.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
                                    ))}
                                </div>
                            </div>

                            <div className="bg-accent/30 p-4 rounded-xl mb-4 relative">
                                <MessageSquare className="w-8 h-8 text-primary/10 absolute -top-2 -right-2 transform rotate-12" />
                                <p className="text-sm text-foreground italic relative z-10">{r.comment}</p>
                                <div className="mt-2 text-xs font-semibold text-primary">
                                    Product: {product?.name || "Unknown Product"}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-border">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${r.approved ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                                    {r.approved ? "Published" : "Pending Approval"}
                                </span>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => toggleApproval(r.id)}
                                        className={`p-2 rounded-lg transition-colors ${r.approved ? 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                                        title={r.approved ? "Unpublish" : "Publish"}
                                    >
                                        {r.approved ? <ThumbsUp className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                                    </button>
                                    <button
                                        onClick={() => deleteReview(r.id)}
                                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Reviews;
