import { Link } from "wouter";
import { Sun } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-background">
      <div className="text-center max-w-sm">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6">
          <Sun size={36} className="text-secondary" />
        </div>
        <h1 className="font-display font-extrabold text-5xl text-foreground mb-3">404</h1>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Page Not Found</h2>
        <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold px-7 py-3.5 rounded-xl hover:opacity-90 transition-all hover:-translate-y-px hover:shadow-lg"
        >
          Back to Directory
        </Link>
      </div>
    </div>
  );
}
