import { useState } from "react";
import { Phone, MessageCircle, MapPin, Star, BadgeCheck, Bookmark, BookmarkCheck, ChevronRight } from "lucide-react";
import type { Vendor } from "@workspace/api-client-react";
import { isSaved, toggleSaved } from "@/lib/saved";
import VendorModal from "./VendorModal";

interface Props {
  vendor: Vendor;
  onSaveChange?: () => void;
}

export default function VendorCard({ vendor, onSaveChange }: Props) {
  const [saved, setSaved] = useState(() => isSaved(vendor.id));
  const [modalOpen, setModalOpen] = useState(false);

  function handleSave(e: React.MouseEvent) {
    e.stopPropagation();
    const next = toggleSaved(vendor.id);
    setSaved(next);
    window.dispatchEvent(new Event("solargy-saved-changed"));
    onSaveChange?.();
  }

  const services = vendor.services.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <>
      <div
        className={`group relative bg-card border rounded-xl cursor-pointer transition-all active:scale-[0.99] hover:-translate-y-0.5 hover:shadow-lg ${
          vendor.featured ? "border-primary/40 bg-primary/[0.03]" : "border-card-border hover:border-border"
        }`}
        onClick={() => setModalOpen(true)}
        data-testid={`vendor-card-${vendor.id}`}
      >
        {vendor.featured && (
          <div className="absolute top-0 right-0 bg-gradient-to-r from-primary to-accent text-secondary text-[10px] font-display font-bold px-3 py-1 rounded-bl-lg rounded-tr-xl tracking-wide uppercase z-10">
            Featured
          </div>
        )}

        <div className="p-4 sm:p-5 flex gap-3 sm:gap-4">
          {/* Logo */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-xl bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center font-display font-extrabold text-sm sm:text-base text-primary tracking-tight">
            {vendor.logo}
          </div>

          {/* Body */}
          <div className="flex-1 min-w-0">
            {/* Name row */}
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2 flex-wrap min-w-0">
                <span className="font-display font-bold text-sm sm:text-base text-foreground leading-tight">{vendor.name}</span>
                {vendor.verified && (
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                    <BadgeCheck size={10} /> Verified
                  </span>
                )}
              </div>
              <button
                onClick={handleSave}
                className="flex-shrink-0 p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-primary touch-manipulation"
                data-testid={`save-vendor-${vendor.id}`}
              >
                {saved ? <BookmarkCheck size={16} className="text-primary" /> : <Bookmark size={16} />}
              </button>
            </div>

            {/* Meta row */}
            <div className="flex items-center gap-2 flex-wrap text-xs text-muted-foreground mb-2">
              <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium border border-muted-border whitespace-nowrap">
                {vendor.category}
              </span>
              <span className="flex items-center gap-0.5 whitespace-nowrap"><MapPin size={10} />{vendor.city}, {vendor.state}</span>
              {vendor.rating !== null && vendor.rating !== undefined && (
                <span className="flex items-center gap-0.5 text-primary font-semibold whitespace-nowrap">
                  <Star size={11} fill="currentColor" /> {vendor.rating.toFixed(1)}
                  <span className="text-muted-foreground font-normal">({vendor.reviewCount})</span>
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-foreground/70 line-clamp-2 mb-2.5">{vendor.description}</p>

            {/* Service tags */}
            <div className="flex gap-1.5 flex-wrap mb-3">
              {services.slice(0, 3).map((s) => (
                <span key={s} className="text-[10px] sm:text-[11px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full border border-muted-border whitespace-nowrap">
                  {s}
                </span>
              ))}
              {services.length > 3 && (
                <span className="text-[10px] sm:text-[11px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full border border-muted-border">
                  +{services.length - 3}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${vendor.phone}`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 bg-secondary text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-secondary/80 transition-colors touch-manipulation active:opacity-80"
                data-testid={`call-vendor-${vendor.id}`}
              >
                <Phone size={12} /> Call
              </a>
              <a
                href={`https://wa.me/${vendor.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 bg-green-500 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-green-600 transition-colors touch-manipulation active:opacity-80"
                data-testid={`whatsapp-vendor-${vendor.id}`}
              >
                <MessageCircle size={12} /> WhatsApp
              </a>
              <button
                className="ml-auto flex items-center gap-0.5 text-xs font-semibold text-primary transition-colors touch-manipulation"
                data-testid={`view-profile-${vendor.id}`}
              >
                Profile <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <VendorModal vendor={vendor} onClose={() => setModalOpen(false)} />
      )}
    </>
  );
}
