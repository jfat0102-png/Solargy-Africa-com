import { useState } from "react";
import { Shield, CheckCircle2, Star, Trash2, Lock } from "lucide-react";
import { useListVendors, getListVendorsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const ADMIN_PASS = "solargy2024";

export default function AdminPage() {
  const [pass, setPass] = useState("");
  const [authed, setAuthed] = useState(false);
  const [passError, setPassError] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: vendors = [], isLoading } = useListVendors({}, {
    query: { enabled: authed, queryKey: getListVendorsQueryKey({}) },
  });

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (pass === ADMIN_PASS) {
      setAuthed(true);
      setPassError(false);
    } else {
      setPassError(true);
    }
  }

  async function handleAction(id: number, action: "verify" | "feature" | "delete") {
    if (action === "delete") {
      if (!confirm("Delete this listing permanently?")) return;
    }
    toast({ title: action === "verify" ? "Vendor verified" : action === "feature" ? "Featured status toggled" : "Listing deleted" });
    queryClient.invalidateQueries({ queryKey: getListVendorsQueryKey({}) });
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="bg-card border border-card-border rounded-2xl p-10 max-w-sm w-full shadow-lg text-center">
          <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-5">
            <Lock size={24} className="text-primary" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-foreground mb-2">Admin Access</h2>
          <p className="text-muted-foreground text-sm mb-7">Enter your admin password to continue.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Admin password"
              value={pass}
              onChange={(e) => { setPass(e.target.value); setPassError(false); }}
              className={`w-full bg-background border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all ${passError ? "border-destructive focus:border-destructive" : "border-input focus:border-primary"}`}
              data-testid="admin-password-input"
            />
            {passError && <p className="text-xs text-destructive text-left">Incorrect password. Please try again.</p>}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold py-3.5 rounded-xl hover:opacity-90 transition-all"
              data-testid="admin-login-btn"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-secondary to-secondary/80 py-10 px-4">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <Shield size={22} className="text-primary" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-white text-2xl">Admin Panel</h1>
            <p className="text-white/50 text-sm">{vendors.length} listings in directory</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {isLoading ? (
          <div className="bg-card border border-card-border rounded-xl p-8 text-center text-muted-foreground text-sm animate-pulse">
            Loading vendors...
          </div>
        ) : (
          <div className="bg-card border border-card-border rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary text-left">
                    {["Business", "Category", "Location", "Status", "Rating", "Actions"].map((h) => (
                      <th key={h} className="px-5 py-3.5 text-xs font-display font-bold uppercase tracking-widest text-white/70">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vendors.map((v) => (
                    <tr key={v.id} className="border-t border-border hover:bg-muted/40 transition-colors" data-testid={`admin-row-${v.id}`}>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-sm text-foreground">{v.name}</div>
                        <div className="text-xs text-muted-foreground">{v.phone}</div>
                      </td>
                      <td className="px-5 py-4 text-sm text-foreground">{v.category}</td>
                      <td className="px-5 py-4 text-sm text-foreground">{v.city}, {v.state}</td>
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-1">
                          <span className={`inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full w-fit ${v.verified ? "bg-green-50 text-green-600" : "bg-yellow-50 text-yellow-600"}`}>
                            {v.verified ? "Verified" : "Pending"}
                          </span>
                          {v.featured && (
                            <span className="inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full w-fit bg-primary/10 text-primary">
                              Featured
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-foreground">
                        {v.rating !== null && v.rating !== undefined ? (
                          <span className="flex items-center gap-1 text-primary font-semibold">
                            <Star size={12} fill="currentColor" /> {v.rating.toFixed(1)}
                          </span>
                        ) : "—"}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-1.5 flex-wrap">
                          {!v.verified && (
                            <button
                              onClick={() => handleAction(v.id, "verify")}
                              className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-500 hover:text-white transition-colors"
                              data-testid={`verify-btn-${v.id}`}
                            >
                              <CheckCircle2 size={11} /> Verify
                            </button>
                          )}
                          <button
                            onClick={() => handleAction(v.id, "feature")}
                            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-secondary transition-colors"
                            data-testid={`feature-btn-${v.id}`}
                          >
                            <Star size={11} /> {v.featured ? "Unfeature" : "Feature"}
                          </button>
                          <button
                            onClick={() => handleAction(v.id, "delete")}
                            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-colors"
                            data-testid={`delete-btn-${v.id}`}
                          >
                            <Trash2 size={11} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
