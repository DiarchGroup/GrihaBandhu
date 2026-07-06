"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Check, Mail, Phone, MapPin, Globe, MessageSquare, Send, ChevronDown } from "lucide-react";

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
    <main className="bg-white pt-20 text-[#1a1a1a]">
      {/* TOAST SYSTEM */}
      {toastText && (
        <div className="fixed top-20 right-4 left-4 sm:left-auto sm:right-5 z-[9999] flex sm:max-w-[320px] items-center gap-2.5 bg-[#0f6e56] text-white px-5 py-4 rounded-lg shadow-xl border border-[#5dcaa5]/30">
          <Check className="size-4 shrink-0" />
          <span className="text-[13px] font-medium leading-relaxed">{toastText}</span>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative w-full">
        <img
          src="contact-banner.png"
          alt="Get in touch"
          className="w-full h-44 sm:h-52 md:h-60 object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 lg:px-20">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Get in <span className="text-[#5dcaa5]">touch</span>
          </h1>
          <p className="mt-3  sm:text-[#5dcaa5] text-white text-sm sm:text-base">
            Talk to our team — we respond within <span className="sm:text-[#5dcaa5] text-white">4 hours</span>
          </p>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#5dcaa5]" />
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">

          {/* COLUMN 1: SEND A MESSAGE FORM */}
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl text-[#0f5b4d] font-semibold border-b border-[#f0f4f8] pb-3 mb-5">Send us a message</h1>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-[#e8edf2] bg-white p-4 sm:p-6 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-gray-900">
                Full name
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  type="text"
                  value={formData.name}
                />
              </label>

              <label className="block text-sm font-medium text-gray-900">
                Mobile number
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  type="tel"
                  value={formData.phone}
                />
              </label>

              <label className="block text-sm font-medium text-gray-900">
                Email address
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  type="email"
                  value={formData.email}
                />
              </label>

              <label className="block text-sm font-medium text-gray-900">
                City
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Patna, Ranchi, Lucknow..."
                  type="text"
                  value={formData.city}
                />
              </label>

              <label className="block text-sm font-medium text-gray-900 md:col-span-2">
                How can we help?
                <div className="relative mt-2">
                  <select
                    className="h-11 w-full appearance-none truncate rounded-lg border border-[#e2e8f0] bg-white pl-3 pr-10 text-sm text-gray-900 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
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
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
                </div>
              </label>

              <label className="block text-sm font-medium text-gray-900 md:col-span-2">
                Message
                <textarea
                  className="mt-2 min-h-28 w-full rounded-lg border border-[#e2e8f0] px-3 py-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10"
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us more about your project or query..."
                  rows={7}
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
          </div>

          {/* COLUMN 2: OFFICE INFO & FOUNDER CARD */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-[#0d1b2a] p-4 sm:p-6 text-white shadow-sm">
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

            <div className="rounded-2xl border border-none bg-[#0f6e56] p-4 sm:p-6 text-white shadow-sm">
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
