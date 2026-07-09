"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { BadgeIndianRupee, Check, Landmark, MapPin, Calendar, BarChart3, Shield, Send } from "lucide-react";

// Inline StatusBadge
function PageStatusBadge({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2 border border-[#D6A34A]/25 bg-[#F5EBD8] px-3 py-1.5 rounded-full select-none">
      <span className="size-2 bg-[#D6A34A] rounded-full shrink-0" />
      <span className="font-satoshi text-[10px] font-bold uppercase tracking-widest text-[#D6A34A]">{text}</span>
    </div>
  );
}

const cities = [
  { name: "Patna", status: "live", label: "Taken" },
  { name: "Ranchi", status: "live", label: "Taken" },
  { name: "Dhanbad", status: "live", label: "Taken" },
  { name: "Lucknow", status: "new", label: "Activating" },
  { name: "Bhopal", status: "new", label: "Activating" },
  { name: "Varanasi", status: "open", label: "Available", desc: "Varanasi franchise: Market ₹18,000 Cr/yr · 0 organised competition · High PMAY demand · ₹50L+ revenue potential in Year 1" },
  { name: "Agra", status: "open", label: "Available", desc: "Agra franchise: Market ₹14,000 Cr/yr · Heritage + industrial belt · Yamuna corridor growth" },
  { name: "Raipur", status: "open", label: "Available", desc: "Raipur franchise: Market ₹12,000 Cr/yr · Mining belt urbanisation · Industrial worker housing demand" },
  { name: "Prayagraj", status: "open", label: "Available", desc: "Prayagraj franchise: Market ₹16,000 Cr/yr · Smart city · High government employee base" },
  { name: "Guwahati", status: "open", label: "Available", desc: "Guwahati franchise: Market ₹10,000 Cr/yr · Northeast hub · Zero organised competition" },
  { name: "Jodhpur", status: "open", label: "Available", desc: "Jodhpur franchise: Market ₹12,000 Cr/yr · Premium Rajasthan market · NRI and tourism-linked demand" },
  { name: "Bhubaneswar", status: "open", label: "Available", desc: "Bhubaneswar franchise: Market ₹14,000 Cr/yr · Smart city · IT hub growth" },
];

export default function FranchisePage() {
  const [toastText, setToastText] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", phone: "", city: "" });
  const franchiseMutation = useMutation({
    mutationFn: async (payload: typeof formData) => {
      const response = await fetch("/api/franchise/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Unable to submit franchise application");
      return response.json() as Promise<{ id: string }>;
    },
    onSuccess: ({ id }) => {
      showToast(`Franchise application submitted! Reference ${id}. Our team will call within 24 hours.`);
      setFormData({ name: "", phone: "", city: "" });
    },
    onError: () => showToast("Could not submit application. Please check the details and try again."),
  });

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const handleCityClick = (city: typeof cities[0]) => {
    if (city.status === "live") {
      showToast(`${city.name} territory is already active and managed by our local partner.`);
    } else if (city.status === "new") {
      showToast(`${city.name} territory is currently activating safety checks and will be live soon.`);
    } else {
      showToast(city.desc || `${city.name} is available for franchise allocation.`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      showToast("Please enter your name and mobile number to proceed.");
      return;
    }
    franchiseMutation.mutate(formData);
  };

  return (
    <main className="bg-[#F7F7F5] pt-[96px] text-[#111111] min-h-screen">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-24 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#111111] text-white px-5 py-4 rounded-xl border border-[#D6A34A]/30 shadow-2xl animate-fadeIn">
          <Check className="size-4 shrink-0 text-[#D6A34A]" />
          <span className="font-satoshi text-xs font-bold uppercase tracking-wider">{toastText}</span>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="bg-[#111111] text-white py-24 text-center border-b border-[#ECECEC]/10 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-[#D6A34A]/5 blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-6 relative z-10">
          {/* Decorative layout border lines */}
          <div className="absolute top-0 left-6 w-3 h-3 border-l border-t border-white/10"></div>
          <div className="absolute top-0 right-6 w-3 h-3 border-r border-t border-white/10"></div>

          <div className="mb-6">
            <PageStatusBadge text="Pan India expansion — 50 cities by 2030" />
          </div>
          <h1 className="font-satoshi font-black text-5xl md:text-7xl uppercase tracking-tight leading-[0.98] text-white select-none">
            Operate Grihabandhu<br />in <span className="relative inline-block px-3 mx-1 text-white"><span className="absolute inset-0 bg-[#D6A34A] -rotate-[2deg] rounded-sm -z-10" />Your City</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl font-satoshi text-sm uppercase tracking-widest text-[#D9D9D9]/80 leading-relaxed font-semibold">
            Exclusive territory · Proven platform · 70% revenue share · Full training and support
          </p>
          <button
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-[#D6A34A] bg-[#D6A34A] px-6 py-3.5 text-xs font-satoshi font-bold uppercase tracking-[0.02em] text-[#111111] hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer shadow-sm"
            onClick={() => showToast("Opening franchise application form. Scroll down or fill the form on the right.")}
            type="button"
          >
            Apply for franchise
          </button>
        </div>
      </section>

      {/* DETAILS SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          
          {/* COLUMN 1: INFORMATION */}
          <div className="space-y-6">
            <div className="rounded-[20px] border border-[#ECECEC] bg-white p-6 relative shadow-sm">
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#ECECEC]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#ECECEC]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#ECECEC]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#ECECEC]"></div>

              <h2 className="font-satoshi font-black text-lg uppercase tracking-wider border-b border-[#ECECEC] pb-3 mb-4 text-[#111111]">
                Franchise investment details
              </h2>
              
              <div className="space-y-3.5">
                {[
                  [BadgeIndianRupee, "Franchise fee (one-time)", "₹25 Lakh + GST"],
                  [Shield, "Security deposit (refundable)", "₹15 Lakh"],
                  [Landmark, "Annual brand fee", "₹2 Lakh/year"],
                  [MapPin, "Territory (exclusive)", "50 km radius"],
                  [Calendar, "Agreement term", "5 years, renewable"],
                  [BarChart3, "Break-even at", "25 projects"],
                ].map(([Icon, label, value]) => {
                  const IconComp = Icon as typeof BadgeIndianRupee;
                  return (
                    <div key={label as string} className="flex items-center justify-between border-b border-[#ECECEC] pb-3 last:border-b-0 last:pb-0 font-satoshi text-xs font-semibold text-[#4B4B4B]">
                      <div className="flex items-center gap-3">
                        <span className="grid size-8 place-items-center rounded bg-[#D6A34A]/15 text-[#D6A34A]">
                          <IconComp className="size-4" />
                        </span>
                        <span>{label as string}</span>
                      </div>
                      <strong className="text-right font-bold text-[#111111]">{value as string}</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[20px] border border-[#ECECEC] bg-white p-6 relative shadow-sm">
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#ECECEC]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#ECECEC]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#ECECEC]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#ECECEC]"></div>

              <h2 className="font-satoshi font-black text-lg uppercase tracking-wider border-b border-[#ECECEC] pb-3 mb-4 text-[#111111]">
                Partner tiers
              </h2>
              
              <div className="space-y-3 font-satoshi">
                <div className="rounded-xl border border-[#ECECEC] bg-[#F7F7F5] p-4 text-xs font-semibold">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-[#111111]">Silver</span>
                    <span className="px-2 py-0.5 bg-neutral-200 text-[#4B4B4B] text-[9px] font-bold rounded">₹0–49L GMV/month</span>
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-[#757575] lowercase font-medium">30% royalty · Standard support · Monthly review</p>
                </div>

                <div className="rounded-xl border border-[#D6A34A]/25 bg-[#F5EBD8] p-4 text-xs font-semibold">
                  <div className="flex items-center justify-between font-bold text-[#111111]">
                    <span className="text-[#D6A34A]">Gold</span>
                    <span className="px-2 py-0.5 bg-[#D6A34A] text-white text-[9px] font-bold rounded">₹50L–1.5 Cr GMV/month</span>
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-[#757575] lowercase font-medium">25% royalty · Priority support · Co-marketing</p>
                </div>

                <div className="rounded-xl border border-[#ECECEC] bg-[#111111] text-white p-4 text-xs font-semibold">
                  <div className="flex items-center justify-between font-bold">
                    <span>Platinum</span>
                    <span className="px-2 py-0.5 bg-[#D6A34A] text-[#111111] text-[9px] font-bold rounded">₹1.5 Cr+ GMV/month</span>
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-[#D9D9D9] lowercase font-medium">20% royalty · Dedicated RM · Multi-city rights · Board advisory</p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: CITIES & FORM */}
          <div className="space-y-6">
            <div className="rounded-[20px] border border-[#ECECEC] bg-white p-6 relative shadow-sm">
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#ECECEC]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#ECECEC]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#ECECEC]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#ECECEC]"></div>

              <div className="mb-4 flex items-center justify-between border-b border-[#ECECEC] pb-3 font-satoshi font-black text-lg uppercase tracking-wider text-[#111111]">
                <h2>Cities available now</h2>
                <span className="px-2.5 py-0.5 bg-[#111111] text-white font-satoshi text-[9px] font-bold rounded">Phase 2 — 2027</span>
              </div>
              <p className="mb-4 font-satoshi text-[10px] uppercase tracking-wider text-[#757575] font-semibold">Click any city to see market opportunity details</p>
              
              <div className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <button
                    key={city.name}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-satoshi text-[10px] font-semibold uppercase tracking-wider cursor-pointer transition-all hover:border-[#111111] ${
                      city.status === "live"
                        ? "border-[#111111] bg-[#111111]/10 text-[#111111]"
                        : city.status === "new"
                        ? "border-[#D6A34A]/30 bg-[#F5EBD8] text-[#D6A34A]"
                        : "border-[#ECECEC] bg-[#F7F7F5] text-[#757575]"
                    }`}
                    onClick={() => handleCityClick(city)}
                    type="button"
                  >
                    <span className={`size-1.5 rounded-full ${city.status === "live" ? "bg-[#111111]" : city.status === "new" ? "bg-[#D6A34A]" : "bg-neutral-300"}`} />
                    {city.name} · {city.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-[#ECECEC] bg-white p-6 md:p-8 relative shadow-sm">
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#ECECEC]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#ECECEC]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#ECECEC]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#ECECEC]"></div>
              
              <div className="mb-6 border-b border-[#ECECEC] pb-3 font-satoshi font-black text-lg uppercase tracking-wider text-[#111111]">
                <h2>Apply now</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#757575] font-bold mb-2">
                    01 // Your name
                  </label>
                  <input
                    className="h-11 w-full rounded-xl border border-[#D9D9D9] bg-white px-4 font-satoshi text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#D6A34A]"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
                    type="text"
                    value={formData.name}
                    required
                  />
                </div>

                <div>
                  <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#757575] font-bold mb-2">
                    02 // Mobile number
                  </label>
                  <input
                    className="h-11 w-full rounded-xl border border-[#D9D9D9] bg-white px-4 font-satoshi text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#D6A34A]"
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    type="tel"
                    value={formData.phone}
                    required
                  />
                </div>

                <div>
                  <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#757575] font-bold mb-2">
                    03 // Preferred city
                  </label>
                  <select
                    className="h-11 w-full rounded-xl border border-[#D9D9D9] bg-white px-4 font-satoshi text-xs uppercase tracking-wider text-[#111111] outline-none focus:border-[#D6A34A]"
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    value={formData.city}
                    required
                  >
                    <option value="">Select your city</option>
                    <option value="Varanasi">Varanasi</option>
                    <option value="Agra">Agra</option>
                    <option value="Raipur">Raipur</option>
                    <option value="Prayagraj">Prayagraj</option>
                    <option value="Guwahati">Guwahati</option>
                    <option value="Jodhpur">Jodhpur</option>
                    <option value="Bhubaneswar">Bhubaneswar</option>
                    <option value="Other">Other city</option>
                  </select>
                </div>

                <button
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#2E2E2E] text-white h-12 text-xs font-satoshi font-bold uppercase tracking-[0.02em] cursor-pointer transition-colors shadow-sm"
                  disabled={franchiseMutation.isPending}
                  type="submit"
                >
                  <Send className="size-3.5" />
                  Submit application
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
