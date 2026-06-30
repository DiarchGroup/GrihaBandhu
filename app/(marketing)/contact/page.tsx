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
    <main className="bg-white pt-16 text-[#1a1a1a]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-5 z-[9999] flex max-w-[320px] items-center gap-2.5 bg-[#0f6e56] text-white px-5 py-4 rounded-lg shadow-xl border border-[#5dcaa5]/30">
          <Check className="size-4 shrink-0" />
          <span className="text-[13px] font-medium leading-relaxed">{toastText}</span>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="bg-[#0f6e56] px-6 py-14 text-center text-white">
        <h1 className="font-serif text-4xl font-bold">Get in touch</h1>
        <p className="mt-3 text-[#9fe1cb] text-base">Talk to our team — we respond within 4 hours</p>
      </section>

      {/* CONTACT GRID */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          
          {/* COLUMN 1: SEND A MESSAGE FORM */}
          <form onSubmit={handleSubmit} className="rounded-2xl border border-[#e8edf2] bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold border-b border-[#f0f4f8] pb-3 mb-5">Send us a message</h2>
            
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-[#4a5568]">
                Full name
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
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
                Email address
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  type="email"
                  value={formData.email}
                />
              </label>

              <label className="block text-sm font-medium text-[#4a5568]">
                City
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Patna, Ranchi, Lucknow..."
                  type="text"
                  value={formData.city}
                />
              </label>

              <label className="block text-sm font-medium text-[#4a5568] md:col-span-2">
                How can we help?
                <select
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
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
              </label>

              <label className="block text-sm font-medium text-[#4a5568] md:col-span-2">
                Message
                <textarea
                  className="mt-2 min-h-28 w-full rounded-lg border border-[#e2e8f0] px-3 py-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us more about your project or query..."
                  rows={4}
                  value={formData.message}
                />
              </label>
            </div>

            <button
              className="mt-5 flex items-center gap-2 rounded-lg bg-[#1d9e75] px-6 h-11 text-sm font-semibold text-white hover:bg-[#0f6e56] transition-all cursor-pointer border-none"
              disabled={contactMutation.isPending}
              type="submit"
            >
              <Send className="size-4" />
              Send message
            </button>
          </form>

          {/* COLUMN 2: OFFICE INFO & FOUNDER CARD */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-[#0d1b2a] p-6 text-white shadow-sm">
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
                    <div key={label as string} className="flex gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#1d9e75]/20 text-[#5dcaa5]">
                        <IconComp className="size-5" />
                      </span>
                      <div>
                        <div className="text-[11px] text-[#7a9eba] font-medium tracking-wide uppercase">{label as string}</div>
                        <div className="mt-1 text-sm font-semibold text-white leading-relaxed">{value as string}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-none bg-[#0f6e56] p-6 text-white shadow-sm">
              <h3 className="text-base font-semibold text-white mb-2">Talk to Ranjan Kumar Ojha</h3>
              <p className="text-xs text-[#9fe1cb] leading-relaxed mb-4">
                Founder and MD, Diarch Group. Available for investor, franchise, and large project discussions.
              </p>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold text-white">
                RERA Registered · GRB-BIHAR-2026
              </div>
              <button
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#f5c842] h-11 text-sm font-semibold text-[#0d1b2a] hover:bg-[#e6b820] transition-all cursor-pointer border-none"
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
