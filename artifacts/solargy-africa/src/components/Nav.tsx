import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Sun, Bookmark, BookOpen, Menu, X, Plus, Home } from "lucide-react";
import { getSavedIds } from "@/lib/saved";

export default function Nav() {
  const [location] = useLocation();
  const [savedCount, setSavedCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function update() { setSavedCount(getSavedIds().length); }
    update();
    window.addEventListener("solargy-saved-changed", update);
    return () => window.removeEventListener("solargy-saved-changed", update);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const links = [
    { href: "/", label: "Directory", icon: <Home size={15} />, badge: null as number | null },
    { href: "/blog", label: "Blog", icon: <BookOpen size={15} />, badge: null as number | null },
    { href: "/saved", label: "Saved", icon: <Bookmark size={15} />, badge: savedCount > 0 ? savedCount : null },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-secondary shadow-md" data-testid="nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="flex items-center gap-2" data-testid="nav-logo">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sun size={18} className="text-secondary" />
            </div>
            <span className="font-display font-extrabold text-lg sm:text-xl text-white">
              Solargy<span className="text-primary">Africa</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location === l.href
                    ? "text-primary bg-white/10"
                    : "text-white/70 hover:text-white hover:bg-white/8"
                }`}
              >
                {l.icon}
                {l.label}
                {l.badge !== null && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-secondary text-[10px] font-bold flex items-center justify-center">
                    {l.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/submit"
              className="flex items-center gap-1.5 bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold text-sm px-5 py-2.5 rounded-lg hover:opacity-90 transition-all hover:-translate-y-px hover:shadow-lg"
            >
              <Plus size={14} /> List Your Business
            </Link>
          </div>

          {/* Mobile: show saved badge + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/saved"
              className="relative p-2 text-white/70 hover:text-white touch-manipulation"
            >
              <Bookmark size={20} />
              {savedCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-primary text-secondary text-[9px] font-bold flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </Link>
            <button
              className="p-2 text-white/70 hover:text-white touch-manipulation"
              onClick={() => setMenuOpen(!menuOpen)}
              data-testid="nav-mobile-toggle"
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute top-14 left-0 right-0 bg-secondary border-t border-white/10 shadow-2xl p-4 flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-colors touch-manipulation ${
                  location === l.href ? "text-primary bg-white/10" : "text-white/80 hover:text-white hover:bg-white/8"
                }`}
              >
                {l.icon}
                {l.label}
                {l.badge !== null && (
                  <span className="ml-auto w-6 h-6 rounded-full bg-primary text-secondary text-xs font-bold flex items-center justify-center">
                    {l.badge}
                  </span>
                )}
              </Link>
            ))}
            <div className="h-px bg-white/10 my-1" />
            <Link
              href="/submit"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold text-base px-5 py-3.5 rounded-xl touch-manipulation"
            >
              <Plus size={16} /> List Your Business
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
