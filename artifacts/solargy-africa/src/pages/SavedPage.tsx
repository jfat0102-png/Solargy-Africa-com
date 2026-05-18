import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Bookmark, ArrowRight } from "lucide-react";
import { useListVendors, getListVendorsQueryKey } from "@workspace/api-client-react";
import VendorCard from "@/components/VendorCard";
import { getSavedIds } from "@/lib/saved";

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<number[]>(() => getSavedIds());

  useEffect(() => {
    function update() { setSavedIds(getSavedIds()); }
    window.addEventListener("solargy-saved-changed", update);
    return () => window.removeEventListener("solargy-saved-changed", update);
  }, []);

  const { data: allVendors = [], isLoading } = useListVendors({}, {
    query: { queryKey: getListVendorsQueryKey({}) },
  });

  const savedVendors = allVendors.filter((v) => savedIds.includes(v.id));

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-secondary via-secondary/90 to-secondary/80 py-14 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(247,166,20,0.08)_0%,transparent_70%)]" />
        <div className="relative">
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl mb-3">
            Saved Vendors
          </h1>
          <p className="text-white/55 text-sm">
            {savedIds.length} vendor{savedIds.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-card border border-card-border rounded-xl p-5 flex gap-4 animate-pulse">
                <div className="w-14 h-14 rounded-xl bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-1/3" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                  <div className="h-3 bg-muted rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : savedVendors.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-5">
              <Bookmark size={28} className="text-muted-foreground" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">No saved vendors yet</h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
              Browse the directory and tap the bookmark icon on any vendor to save them here.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold text-sm px-6 py-3 rounded-xl hover:opacity-90 transition-all"
              data-testid="browse-vendors-link"
            >
              Browse Vendors <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {savedVendors.map((v) => (
              <VendorCard
                key={v.id}
                vendor={v}
                onSaveChange={() => setSavedIds(getSavedIds())}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
