import { useState } from "react";
import { useLocation } from "wouter";
import { CheckCircle2, Building2 } from "lucide-react";
import { useCreateVendor } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListVendorsQueryKey, getGetVendorStatsQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { ALL_STATES, CATEGORIES } from "@/lib/nigeria-states";

const ACTIVE_STATES = ["Lagos", "FCT (Abuja)", "Rivers", "Kano", "Enugu"];

export default function SubmitPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const createVendor = useCreateVendor();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "", category: "", state: "", city: "",
    phone: "", whatsapp: "", services: "", description: "",
  });

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.category || !form.state || !form.city || !form.phone) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    createVendor.mutate(
      { data: { ...form, whatsapp: form.whatsapp || form.phone.replace(/\D/g, "") } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListVendorsQueryKey({}) });
          queryClient.invalidateQueries({ queryKey: getGetVendorStatsQueryKey() });
          setSubmitted(true);
        },
        onError: () => {
          toast({ title: "Failed to submit listing. Please try again.", variant: "destructive" });
        },
      }
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="bg-card border border-card-border rounded-2xl p-10 max-w-md w-full text-center shadow-lg">
          <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-green-500" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-foreground mb-3">Listing Submitted!</h2>
          <p className="text-muted-foreground text-sm mb-7 leading-relaxed">
            Your business has been submitted and is pending admin review. It will appear in the directory once approved.
          </p>
          <button
            onClick={() => setLocation("/")}
            className="w-full bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold py-3.5 rounded-xl hover:opacity-90 transition-all"
            data-testid="back-to-directory-btn"
          >
            Back to Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-secondary via-secondary/90 to-secondary/80 py-14 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(247,166,20,0.08)_0%,transparent_70%)]" />
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-5">
            <Building2 size={24} className="text-secondary" />
          </div>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl mb-3">List Your Business</h1>
          <p className="text-white/55 text-sm max-w-sm mx-auto">Join thousands of solar vendors on Nigeria's #1 solar directory.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <form onSubmit={handleSubmit} className="bg-card border border-card-border rounded-2xl p-8 shadow-sm space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                Business Name <span className="text-destructive">*</span>
              </label>
              <input
                type="text" value={form.name} onChange={(e) => update("name", e.target.value)}
                placeholder="e.g. SunPower Nigeria Ltd"
                className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                data-testid="input-business-name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                Category <span className="text-destructive">*</span>
              </label>
              <select
                value={form.category} onChange={(e) => update("category", e.target.value)}
                className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all cursor-pointer"
                data-testid="select-category"
              >
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                State <span className="text-destructive">*</span>
              </label>
              <select
                value={form.state} onChange={(e) => update("state", e.target.value)}
                className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all cursor-pointer"
                data-testid="select-state"
              >
                <option value="">Select state</option>
                {ALL_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                City <span className="text-destructive">*</span>
              </label>
              <input
                type="text" value={form.city} onChange={(e) => update("city", e.target.value)}
                placeholder="e.g. Victoria Island"
                className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                data-testid="input-city"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">
                Phone Number <span className="text-destructive">*</span>
              </label>
              <input
                type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                data-testid="input-phone"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">WhatsApp Number</label>
              <input
                type="tel" value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)}
                placeholder="2348000000000"
                className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                data-testid="input-whatsapp"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              Services Offered <span className="text-destructive">*</span>
            </label>
            <input
              type="text" value={form.services} onChange={(e) => update("services", e.target.value)}
              placeholder="e.g. Solar installation, inverter setup, battery supply"
              className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              data-testid="input-services"
            />
            <p className="text-xs text-muted-foreground mt-1">Separate multiple services with commas</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-1.5">Business Description</label>
            <textarea
              value={form.description} onChange={(e) => update("description", e.target.value)}
              placeholder="Tell customers about your business, experience, and what makes you stand out..."
              rows={4}
              className="w-full bg-background border border-input rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
              data-testid="input-description"
            />
          </div>

          <button
            type="submit"
            disabled={createVendor.isPending}
            className="w-full bg-gradient-to-r from-primary to-accent text-secondary font-display font-bold text-base py-4 rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-px hover:shadow-lg"
            data-testid="submit-listing-btn"
          >
            {createVendor.isPending ? "Submitting..." : "Submit Listing for Review"}
          </button>
        </form>
      </div>
    </div>
  );
}
