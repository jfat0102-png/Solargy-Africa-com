import { useState } from "react";
import { X, Phone, MessageCircle, MapPin, Star, BadgeCheck, Send } from "lucide-react";
import { useGetVendorReviews, getGetVendorReviewsQueryKey, useCreateReview } from "@workspace/api-client-react";
import type { Vendor } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

interface Props {
  vendor: Vendor;
  onClose: () => void;
}

export default function VendorModal({ vendor, onClose }: Props) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: reviews = [], isLoading: reviewsLoading } = useGetVendorReviews(vendor.id, {
    query: { queryKey: getGetVendorReviewsQueryKey(vendor.id) },
  });
  const createReview = useCreateReview();

  const [reviewForm, setReviewForm] = useState({ reviewerName: "", rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewForm.reviewerName.trim() || !reviewForm.comment.trim()) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    createReview.mutate(
      { id: vendor.id, data: reviewForm },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetVendorReviewsQueryKey(vendor.id) });
          setReviewForm({ reviewerName: "", rating: 5, comment: "" });
          toast({ title: "Review submitted!" });
          setSubmitting(false);
        },
        onError: () => {
          toast({ title: "Failed to submit review", variant: "destructive" });
          setSubmitting(false);
        },
      }
    );
  }

  const services = vendor.services.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-[200] bg-secondary/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      data-testid="vendor-modal-overlay"
    >
      <div
        className="bg-card rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        data-testid="vendor-modal"
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-secondary to-secondary/80 p-7 rounded-t-2xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            data-testid="modal-close"
          >
            <X size={16} />
          </button>
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-display font-extrabold text-xl text-secondary mb-4">
            {vendor.logo}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="font-display font-extrabold text-2xl text-white">{vendor.name}</h2>
            {vendor.verified && (
              <span className="flex items-center gap-1 text-xs font-semibold text-green-400 bg-green-400/15 px-2.5 py-1 rounded-full">
                <BadgeCheck size={12} /> Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-2 flex-wrap text-sm text-white/60">
            <span className="text-white/80 font-medium">{vendor.category}</span>
            <span className="flex items-center gap-1"><MapPin size={12} />{vendor.city}, {vendor.state}</span>
            {vendor.rating !== null && vendor.rating !== undefined && (
              <span className="flex items-center gap-1 text-primary font-semibold">
                <Star size={13} fill="currentColor" /> {vendor.rating.toFixed(1)} ({vendor.reviewCount} reviews)
              </span>
            )}
          </div>
        </div>

        <div className="p-7 space-y-6">
          {/* Description */}
          <div>
            <p className="text-sm text-foreground/80 leading-relaxed">{vendor.description}</p>
          </div>

          {/* Info grid */}
          <div>
            <h3 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">Contact & Location</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted rounded-lg p-3">
                <div className="text-xs text-muted-foreground mb-1">Phone</div>
                <div className="text-sm font-semibold text-foreground">{vendor.phone}</div>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="text-xs text-muted-foreground mb-1">WhatsApp</div>
                <div className="text-sm font-semibold text-foreground">+{vendor.whatsapp}</div>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="text-xs text-muted-foreground mb-1">City</div>
                <div className="text-sm font-semibold text-foreground">{vendor.city}</div>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="text-xs text-muted-foreground mb-1">State</div>
                <div className="text-sm font-semibold text-foreground">{vendor.state}</div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">Services</h3>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <span key={s} className="text-xs bg-muted text-foreground px-3 py-1.5 rounded-full border border-muted-border font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <a
              href={`tel:${vendor.phone}`}
              className="flex-1 flex items-center justify-center gap-2 bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-secondary/80 transition-colors"
              data-testid="modal-call-btn"
            >
              <Phone size={15} /> Call Now
            </a>
            <a
              href={`https://wa.me/${vendor.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-3 rounded-xl hover:bg-green-600 transition-colors"
              data-testid="modal-whatsapp-btn"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>

          {/* Reviews */}
          <div>
            <h3 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4">Client Reviews</h3>
            {reviewsLoading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-muted rounded-xl p-4 animate-pulse">
                    <div className="h-3 bg-muted-border rounded w-1/3 mb-2" />
                    <div className="h-3 bg-muted-border rounded w-full" />
                  </div>
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm bg-muted rounded-xl">
                No reviews yet. Be the first to review this business.
              </div>
            ) : (
              <div className="space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-muted rounded-xl p-4" data-testid={`review-${r.id}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm text-foreground">{r.reviewerName}</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            fill={i < r.rating ? "currentColor" : "none"}
                            className={i < r.rating ? "text-primary" : "text-muted-foreground"}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-foreground/75">{r.comment}</p>
                    <p className="text-xs text-muted-foreground mt-2">{new Date(r.createdAt).toLocaleDateString("en-NG", { year: "numeric", month: "short", day: "numeric" })}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Write review form */}
            <div className="mt-5 border border-border rounded-xl p-5">
              <h4 className="font-display font-bold text-sm text-foreground mb-4">Write a Review</h4>
              <form onSubmit={handleSubmitReview} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={reviewForm.reviewerName}
                  onChange={(e) => setReviewForm((f) => ({ ...f, reviewerName: e.target.value }))}
                  className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  data-testid="review-name-input"
                />
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setReviewForm((f) => ({ ...f, rating: i + 1 }))}
                      className="p-0.5"
                      data-testid={`star-${i + 1}`}
                    >
                      <Star
                        size={22}
                        fill={i < reviewForm.rating ? "currentColor" : "none"}
                        className={i < reviewForm.rating ? "text-primary" : "text-muted-foreground"}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">{reviewForm.rating} star{reviewForm.rating !== 1 ? "s" : ""}</span>
                </div>
                <textarea
                  placeholder="Share your experience..."
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                  rows={3}
                  className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                  data-testid="review-comment-input"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold text-sm px-5 py-2.5 rounded-lg hover:opacity-90 transition-all disabled:opacity-50"
                  data-testid="submit-review-btn"
                >
                  <Send size={13} /> {submitting ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
