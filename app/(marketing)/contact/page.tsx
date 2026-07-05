"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Check, Mail, Phone, MapPin, Globe, MessageSquare, Send } from "lucide-react";

async function submitContact(formData: { name: string; phone: string; email: string; city: string; helpType: string; message: string }) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  if (!response.ok) throw new Error("Unable to send message");
  return response.json() as Promise<{ id: string }>;
}

export default function ContactPage() {
  const [toastText, setToastText] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", city: "", helpType: "Start a new home project", message: "" });
  const contactMutation = useMutation({
    mutationFn: submitContact,
    onSuccess: ({ id }) => {
      showToast(`Message sent! Reference ${id}. Our team will respond within 4 hours.`);
      setFormData({ name: "", phone: "", email: "", city: "", helpType: "Start a new home project", message: "" });
    },
    onError: () => showToast("Could not send your message. Please check the details and try again."),
  });

  const showToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      showToast("Please enter your name and mobile number to proceed.");
      return;
    }
    contactMutation.mutate(formData);
  };

  return (
    <main className="bg-white pt-20 text-[#171e19]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-24 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#171e19] text-white px-5 py-4 rounded-lg border border-[#ffe17c]/30 shadow-2xl">
          <Check className="size-4 shrink-0 text-[#ffe17c]" />
          <span className="font-satoshi text-xs font-bold uppercase tracking-wider">{toastText}</span>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="bg-[#171e19] py-24 text-center text-white border-b border-[#171e19]/10 relative">
        <div className="mx-auto max-w-4xl px-6 relative z-10">
          <div className="absolute top-0 left-6 w-3 h-3 border-l border-t border-white/20"></div>
          <div className="absolute top-0 right-6 w-3 h-3 border-r border-t border-white/20"></div>

          <h1 className="font-anton text-5xl md:text-7xl uppercase tracking-tight text-white select-none">
            Get in touch
          </h1>
          <p className="mx-auto mt-6 font-satoshi text-sm uppercase tracking-widest text-[#b7c6c2] leading-relaxed font-semibold">
            Talk to our team — we respond within 4 hours
          </p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          
          {/* COLUMN 1: SEND A MESSAGE FORM */}
          <form onSubmit={handleSubmit} className="rounded-xl border border-[#171e19]/10 bg-white p-8 relative shadow-sm">
            {/* L-shaped corner markers */}
            <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#171e19]"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#171e19]"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#171e19]"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#171e19]"></div>
            
            <div className="mb-6 border-b border-[#171e19]/10 pb-3 font-anton text-lg uppercase tracking-wider text-[#171e19]">
              <h2>Send us a message</h2>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                  01 // Full name
                </label>
                <input
                  className="h-11 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  type="text"
                  value={formData.name}
                />
              </div>

              <div>
                <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                  02 // Mobile number
                </label>
                <input
                  className="h-11 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  type="tel"
                  value={formData.phone}
                />
              </div>

              <div>
                <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                  03 // Email address
                </label>
                <input
                  className="h-11 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  type="email"
                  value={formData.email}
                />
              </div>

              <div>
                <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                  04 // City
                </label>
                <input
                  className="h-11 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Patna, Ranchi, Lucknow..."
                  type="text"
                  value={formData.city}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                  05 // How can we help?
                </label>
                <select
                  className="h-11 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                  onChange={(e) => setFormData({ ...formData, helpType: e.target.value })}
                  value={formData.helpType}
                >
                  <option value="Start a new home project">Start a new home project</option>
                  <option value="Ongoing project query">Ongoing project query</option>
                  <option value="Franchise enquiry">Franchise enquiry</option>
                  <option value="Home loan assistance">Home loan assistance</option>
                  <option value="Design or revision query">Design or revision query</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block font-satoshi text-[10px] uppercase tracking-wider text-[#171e19]/60 font-bold mb-2">
                  06 // Message
                </label>
                <textarea
                  className="min-h-28 w-full rounded-lg border border-[#171e19]/15 bg-white px-3 py-3 font-satoshi text-xs uppercase tracking-wider text-[#171e19] outline-none focus:border-[#171e19] focus:ring-1 focus:ring-[#171e19]"
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us more about your project or query..."
                  rows={4}
                  value={formData.message}
                />
              </div>
            </div>

            <button
              className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-[#171e19] bg-[#171e19] text-white h-12 px-6 text-xs font-anton uppercase tracking-wider hover:bg-[#ffe17c] hover:text-[#171e19] transition-colors"
              style={{ color: '#ffffff' }}
              disabled={contactMutation.isPending}
              type="submit"
            >
              <Send className="size-3.5" />
              Send message
            </button>
          </form>

          {/* COLUMN 2: OFFICE INFO & FOUNDER CARD */}
          <div className="space-y-6">
            <div className="rounded-xl border border-[#171e19]/10 bg-[#171e19] p-6 text-white relative shadow-sm">
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-white/20"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-white/20"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-white/20"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-white/20"></div>

              <div className="space-y-4">
                {[
                  [MapPin, "Registered Office", "Diarch Group, Patna, Bihar — 800001"],
                  [Phone, "Customer helpline", "+91 98765 43210"],
                  [Mail, "Email", "hello@grihabandhu.com"],
                  [MessageSquare, "WhatsApp support", "+91 98765 43210 · 9 AM to 9 PM"],
                  [Globe, "Website", "grihabandhu.com"],
                ].map(([Icon, label, value]) => {
                  const IconComp = Icon as typeof MapPin;
                  return (
                    <div key={label as string} className="flex gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0 font-satoshi text-xs font-semibold">
                      <span className="grid size-9 shrink-0 place-items-center rounded bg-white/10 text-[#ffe17c]">
                        <IconComp className="size-4.5" />
                      </span>
                      <div>
                        <div className="text-[#ffe17c] font-bold">{label as string}</div>
                        <div className="mt-1 text-[11px] font-bold text-white leading-relaxed lowercase">{value as string}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#ffe17c]/30 bg-[#ffe17c]/10 p-6 text-[#171e19] relative shadow-sm">
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-[#171e19]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-[#171e19]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-[#171e19]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-[#171e19]"></div>

              <h3 className="font-anton text-lg uppercase tracking-wider text-[#171e19] mb-2 select-none">
                Talk to Ranjan Kumar Ojha
              </h3>
              <p className="font-satoshi text-xs leading-relaxed text-[#171e19]/80 mb-4 font-semibold">
                Founder and MD, Diarch Group. Available for investor, franchise, and large project discussions.
              </p>
              <div className="inline-flex items-center gap-1.5 rounded border border-[#171e19]/30 bg-[#171e19]/5 px-3 py-1 font-satoshi text-[9px] uppercase tracking-widest text-[#171e19] font-bold">
                RERA Registered · GRB-BIHAR-2026
              </div>
              <button
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#171e19] bg-[#171e19] text-white h-11 text-xs font-anton uppercase tracking-wider hover:bg-white hover:text-[#171e19] transition-colors"
                style={{ color: '#ffffff' }}
                onClick={() => showToast("Opening WhatsApp — connecting with RKO directly...")}
                type="button"
              >
                <MessageSquare className="size-4" />
                WhatsApp RKO directly
              </button>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
