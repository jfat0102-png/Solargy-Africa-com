import { useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { useListVendors, getListVendorsQueryKey, useGetVendorStats, getGetVendorStatsQueryKey } from "@workspace/api-client-react";
import VendorCard from "@/components/VendorCard";
import { ALL_STATES, CATEGORIES } from "@/lib/nigeria-states";

const ACTIVE_STATES = ["Lagos", "FCT (Abuja)", "Rivers", "Kano", "Enugu"];

function StateFilter({
  selectedState, setSelectedState, selectedCategory, setSelectedCategory, stats,
}: {
  selectedState: string; setSelectedState: (s: string) => void;
  selectedCategory: string; setSelectedCategory: (s: string) => void;
  stats: any;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
        <h3 className="font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4">Filter by State</h3>
        <div className="flex flex-col gap-1.5 max-h-72 overflow-y-auto pr-1">
          <label className="flex items-center gap-2.5 cursor-pointer text-sm py-1 group">
            <input type="radio" name="state-f" className="accent-accent" checked={!selectedState} onChange={() => setSelectedState("")} />
            <span className="flex-1 text-foreground group-hover:text-accent transition-colors">All States</span>
            <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{stats?.totalVendors ?? 0}</span>
          </label>
          {ALL_STATES.map((state) => {
            const isActive = ACTIVE_STATES.includes(state);
            const cnt = stats?.stateCounts?.find((s: any) => s.state === state)?.count ?? 0;
            return (
              <label
                key={state}
                className={`flex items-center gap-2.5 text-sm py-1 group ${isActive ? "cursor-pointer" : "cursor-not-allowed opacity-40"}`}
              >
                <input
                  type="radio" name="state-f" className="accent-accent"
                  checked={selectedState === state}
                  onChange={() => isActive && setSelectedState(state)}
                  disabled={!isActive}
                />
                <span className={`flex-1 ${isActive ? "text-foreground group-hover:text-accent transition-colors" : "text-muted-foreground"}`}>
                  {state}
                  {!isActive && <span className="ml-1 text-[10px]">(Soon)</span>}
                </span>
                {isActive && cnt > 0 && (
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{cnt}</span>
                )}
              </label>
            );
          })}
        </div>
      </div>

      <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
        <h3 className="font-display font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4">Category</h3>
        <div className="flex flex-col gap-1.5">
          <label className="flex items-center gap-2.5 cursor-pointer text-sm py-1 group">
            <input type="radio" name="cat-f" className="accent-accent" checked={!selectedCategory} onChange={() => setSelectedCategory("")} />
            <span className="flex-1 text-foreground group-hover:text-accent transition-colors">All Categories</span>
            <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{stats?.totalVendors ?? 0}</span>
          </label>
          {CATEGORIES.map((cat) => {
            const cnt = stats?.categoryCounts?.find((c: any) => c.category === cat)?.count ?? 0;
            return cnt > 0 ? (
              <label key={cat} className="flex items-center gap-2.5 cursor-pointer text-sm py-1 group">
                <input
                  type="radio" name="cat-f" className="accent-accent"
                  checked={selectedCategory === cat}
                  onChange={() => setSelectedCategory(cat)}
                />
                <span className="flex-1 text-foreground group-hover:text-accent transition-colors">{cat}</span>
                <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{cnt}</span>
              </label>
            ) : null;
          })}
        </div>
      </div>

      <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-xl p-5">
        <strong className="block font-display font-bold text-sm text-primary mb-2">Boost Your Listing</strong>
        <p className="text-white/60 text-xs leading-relaxed mb-4">Get featured placement, verified badge, and priority visibility.</p>
        <a href="/submit" className="block w-full text-center bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold text-sm py-2.5 rounded-lg hover:opacity-90 transition-all">
          Get Featured
        </a>
      </div>
    </div>
  );
}

export default function DirectoryPage() {
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const params = {
    ...(search ? { q: search } : {}),
    ...(selectedState ? { state: selectedState } : {}),
    ...(selectedCategory ? { category: selectedCategory } : {}),
  };

  const { data: vendors = [], isLoading } = useListVendors(params, {
    query: { queryKey: getListVendorsQueryKey(params) },
  });

  const { data: stats } = useGetVendorStats({
    query: { queryKey: getGetVendorStatsQueryKey() },
  });

  function clearFilters() {
    setSearch("");
    setSelectedState("");
    setSelectedCategory("");
  }

  const hasFilters = !!(search || selectedState || selectedCategory);
  const activeFilterCount = [search, selectedState, selectedCategory].filter(Boolean).length;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary/90 to-secondary/80 py-10 sm:py-16 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(247,166,20,0.12)_0%,transparent_70%)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-primary/15 border border-primary/25 text-primary/90 text-[11px] font-display font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Nigeria's #1 Solar Directory
          </span>
          <h1 className="font-display font-extrabold text-white leading-[1.05] mb-4" style={{ fontSize: "clamp(1.75rem, 6vw, 3.5rem)" }}>
            Find Trusted <span className="text-primary">Solar Vendors</span><br className="hidden sm:block" /> Across Nigeria
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-md mx-auto mb-8 leading-relaxed">
            Connect with verified installers, inverter dealers, battery suppliers, and solar panel distributors near you.
          </p>

          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row rounded-xl overflow-hidden shadow-2xl bg-white gap-0">
            <div className="flex flex-1 items-center border-b sm:border-b-0 sm:border-r border-border">
              <Search size={16} className="ml-4 text-muted-foreground flex-shrink-0" />
              <input
                className="flex-1 px-3 py-3.5 text-foreground text-sm outline-none bg-transparent"
                placeholder="Search by name, service or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="hero-search-input"
              />
              {search && (
                <button onClick={() => setSearch("")} className="mr-3 text-muted-foreground hover:text-foreground">
                  <X size={14} />
                </button>
              )}
            </div>
            <select
              className="border-b sm:border-b-0 sm:border-r border-border bg-white px-4 py-3.5 text-sm text-foreground outline-none cursor-pointer"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              data-testid="hero-state-select"
            >
              <option value="">All States</option>
              {ALL_STATES.map((s) => (
                <option key={s} value={s} disabled={!ACTIVE_STATES.includes(s)}>
                  {s}{!ACTIVE_STATES.includes(s) ? " (Soon)" : ""}
                </option>
              ))}
            </select>
            <button
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-secondary px-6 py-3.5 font-display font-bold text-sm hover:opacity-90 transition-all"
              data-testid="hero-search-btn"
            >
              <Search size={15} /> Search
            </button>
          </div>

          <div className="flex justify-center gap-6 sm:gap-12 mt-10">
            {[
              { value: stats?.totalVendors ?? "—", label: "Listed Vendors" },
              { value: stats?.statesCovered ?? "—", label: "States Covered" },
              { value: stats?.verifiedVendors ?? "—", label: "Verified" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <strong className="font-display font-extrabold text-2xl sm:text-3xl text-primary block">{s.value}+</strong>
                <span className="text-white/45 text-xs">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY BAR */}
      <div className="bg-card border-b border-border sticky top-16 z-30 overflow-x-auto">
        <div className="flex px-2 sm:px-4 gap-0 min-w-max">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              className={`px-4 sm:px-5 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                (cat === "All" ? !selectedCategory : selectedCategory === cat)
                  ? "border-accent text-accent font-semibold"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setSelectedCategory(cat === "All" ? "" : cat)}
              data-testid={`category-btn-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div id="directory-main" className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        <aside className="hidden lg:flex flex-col gap-5">
          <StateFilter
            selectedState={selectedState} setSelectedState={setSelectedState}
            selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
            stats={stats}
          />
        </aside>

        <div>
          {/* Mobile filter bar */}
          <div className="flex items-center justify-between mb-4 lg:hidden gap-3">
            <button
              onClick={() => setFilterOpen(true)}
              className="flex items-center gap-2 border border-border rounded-lg px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
              data-testid="mobile-filter-btn"
            >
              <SlidersHorizontal size={15} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">{vendors.length}</strong> vendor{vendors.length !== 1 ? "s" : ""}
              {selectedState && <span className="hidden sm:inline"> · {selectedState}</span>}
            </p>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                data-testid="clear-filters-btn"
              >
                <X size={12} /> Clear
              </button>
            )}
          </div>

          {/* Desktop result count */}
          <div className="hidden lg:flex items-center justify-between mb-5 gap-3">
            <p className="text-sm text-muted-foreground">
              Showing <strong className="text-foreground">{vendors.length}</strong> vendor{vendors.length !== 1 ? "s" : ""}
              {selectedCategory && ` · ${selectedCategory}`}
              {selectedState && ` · ${selectedState}`}
            </p>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive border border-border rounded-lg px-3 py-2 transition-colors"
                data-testid="clear-filters-btn-desktop"
              >
                <X size={12} /> Clear filters
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-card border border-card-border rounded-xl p-4 flex gap-3 animate-pulse">
                  <div className="w-12 h-12 rounded-xl bg-muted flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-1/2" />
                    <div className="h-3 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : vendors.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Search size={36} className="mx-auto mb-4 opacity-30" />
              <h3 className="font-display font-bold text-lg text-foreground mb-2">No vendors found</h3>
              <p className="text-sm mb-4">Try adjusting your search or filters.</p>
              <button onClick={clearFilters} className="text-sm text-primary hover:underline">Clear all filters</button>
            </div>
          ) : (
            <div className="space-y-3">
              {vendors.map((v) => (
                <VendorCard key={v.id} vendor={v} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE FILTER BOTTOM SHEET */}
      {filterOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end lg:hidden" data-testid="mobile-filter-sheet">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setFilterOpen(false)} />
          <div className="relative bg-background rounded-t-2xl max-h-[85vh] overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-lg text-foreground">Filters</h2>
              <div className="flex gap-2">
                {hasFilters && (
                  <button
                    onClick={() => { clearFilters(); setFilterOpen(false); }}
                    className="text-xs font-medium text-muted-foreground hover:text-destructive border border-border rounded-lg px-3 py-1.5 transition-colors"
                  >
                    Clear all
                  </button>
                )}
                <button
                  onClick={() => setFilterOpen(false)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <StateFilter
              selectedState={selectedState} setSelectedState={setSelectedState}
              selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
              stats={stats}
            />
            <button
              onClick={() => setFilterOpen(false)}
              className="w-full mt-5 bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold py-3.5 rounded-xl hover:opacity-90 transition-all"
            >
              Show {vendors.length} Result{vendors.length !== 1 ? "s" : ""}
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-secondary text-white/50 mt-16 py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-secondary font-display font-extrabold text-sm">S</div>
              <span className="font-display font-extrabold text-white">Solargy<span className="text-primary">Africa</span></span>
            </div>
            <p className="text-sm leading-relaxed">Nigeria's trusted solar vendor directory connecting homeowners and businesses to quality solar energy providers.</p>
          </div>
          <div>
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-3">Directory</h4>
            {["Find Vendors", "All States", "Categories", "Featured"].map((l) => (
              <a key={l} href="/" className="block text-sm mb-2 hover:text-primary transition-colors">{l}</a>
            ))}
          </div>
          <div>
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-3">Resources</h4>
            {["Solar Blog", "Buying Guide", "Install Tips", "FAQ"].map((l) => (
              <a key={l} href="/blog" className="block text-sm mb-2 hover:text-primary transition-colors">{l}</a>
            ))}
          </div>
          <div>
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-3">Business</h4>
            {["List Your Business", "Get Verified", "Featured Placement", "Admin"].map((l) => (
              <a key={l} href={l === "Admin" ? "/admin" : "/submit"} className="block text-sm mb-2 hover:text-primary transition-colors">{l}</a>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-5 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs">
          <span>© {new Date().getFullYear()} SolargyAfrica. All rights reserved.</span>
          <span>Powering Nigeria's clean energy future ☀️</span>
        </div>
      </footer>
    </div>
  );
}
