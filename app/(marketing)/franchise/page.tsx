"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { BadgeIndianRupee, Check, Landmark, MapPin, Calendar, BarChart3, Shield, Send } from "lucide-react";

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
    <main className="bg-white pt-16 text-[#1a1a1a]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#0f6e56] text-white px-5 py-4 rounded-lg shadow-xl border border-[#5dcaa5]/30">
          <Check className="size-4 shrink-0" />
          <span className="text-[13px] font-medium leading-relaxed">{toastText}</span>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="bg-[#0d1b2a] py-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-[#f5c842]/30 bg-[#f5c842]/10 px-4 py-1.5 text-[12px] font-semibold text-[#f5c842]">
            <Landmark className="size-3.5" />
            Pan India expansion — 50 cities by 2030
          </div>
          <h1 className="font-serif text-4xl font-bold leading-tight md:text-[46px]">
            Operate Grihabandhu<br />in <span className="text-[#f5c842]">Your City</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#9ab8cc] leading-relaxed">
            Exclusive territory · Proven platform · 70% revenue share · Full training and support
          </p>
          <button
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f5c842] px-6 py-3.5 text-sm font-semibold text-[#0d1b2a] hover:bg-[#e6b820] transition-all"
            onClick={() => showToast("Opening franchise application form. Scroll down or fill the form on the right.")}
            type="button"
          >
            Apply for franchise
          </button>
        </div>
      </section>

      {/* DETAILS SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          
          {/* COLUMN 1: INFORMATION */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e8edf2] bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold border-b border-[#f0f4f8] pb-3 mb-4">Franchise investment details</h2>
              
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
                    <div key={label as string} className="flex items-center justify-between border-b border-[#f0f4f8] pb-3 last:border-b-0 last:pb-0 text-sm">
                      <div className="flex items-center gap-3">
                        <span className="grid size-8 place-items-center rounded-lg bg-[#e1f5ee] text-[#0f6e56]">
                          <IconComp className="size-4" />
                        </span>
                        <span className="text-[#4a5568]">{label as string}</span>
                      </div>
                      <strong className="text-right font-semibold">{value as string}</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e8edf2] bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold border-b border-[#f0f4f8] pb-3 mb-4">Partner tiers</h2>
              
              <div className="space-y-3">
                <div className="rounded-xl border border-gray-200 bg-white p-4">
                  <div className="flex items-center justify-between font-semibold text-sm">
                    <span>Silver</span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">₹0–49L GMV/month</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#718096]">30% royalty · Standard support · Monthly review</p>
                </div>

                <div className="rounded-xl border border-[#f5c842] bg-[#fffbeb] p-4">
                  <div className="flex items-center justify-between font-semibold text-sm text-[#92400e]">
                    <span>Gold</span>
                    <span className="rounded-full bg-[#f5c842]/20 px-3 py-1 text-xs text-[#b8860b]">₹50L–1.5 Cr GMV/month</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#92400e]">25% royalty · Priority support · Co-marketing</p>
                </div>

                <div className="rounded-xl border border-[#1d9e75] bg-[#e1f5ee] p-4">
                  <div className="flex items-center justify-between font-semibold text-sm text-[#0f6e56]">
                    <span>Platinum</span>
                    <span className="rounded-full bg-[#1d9e75]/20 px-3 py-1 text-xs text-[#0f6e56]">₹1.5 Cr+ GMV/month</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#0f6e56]">20% royalty · Dedicated RM · Multi-city rights · Board advisory</p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: CITIES & FORM */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e8edf2] bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between border-b border-[#f0f4f8] pb-3">
                <h2 className="text-base font-semibold">Cities available now</h2>
                <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-xs font-semibold text-blue-600">Phase 2 — 2027</span>
              </div>
              <p className="mb-4 text-xs text-[#718096]">Click any city to see market opportunity details</p>
              
              <div className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <button
                    key={city.name}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer transition-all hover:scale-[1.02] ${
                      city.status === "live"
                        ? "border-[#1d9e75] bg-[#e1f5ee] text-[#0f6e56]"
                        : city.status === "new"
                        ? "border-[#f5c842] bg-[#fffbeb] text-[#92400e]"
                        : "border-[#93c5fd] bg-[#eff6ff] text-[#1d4ed8] hover:bg-blue-100"
                    }`}
                    onClick={() => handleCityClick(city)}
                    type="button"
                  >
                    <span className={`size-1.5 rounded-full ${city.status === "live" ? "bg-[#1d9e75]" : city.status === "new" ? "bg-[#d97706]" : "bg-[#1d4ed8]"}`} />
                    {city.name} · {city.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e8edf2] bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold border-b border-[#f0f4f8] pb-3 mb-4">Apply now</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-medium text-[#4a5568]">
                  Your name
                  <input
                    className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
                    type="text"
                    value={formData.name}
                  />
                </label>

                <label className="block text-sm font-medium text-[#4a5568]">
                  Mobile number
                  <input
                    className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    type="tel"
                    value={formData.phone}
                  />
                </label>

                <label className="block text-sm font-medium text-[#4a5568]">
                  Preferred city
                  <select
                    className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    value={formData.city}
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
                </label>

                <button
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1d9e75] h-11 text-sm font-semibold text-white hover:bg-[#0f6e56] transition-all cursor-pointer border-none"
                  disabled={franchiseMutation.isPending}
                  type="submit"
                >
                  <Send className="size-4" />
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
