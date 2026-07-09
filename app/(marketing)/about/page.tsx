import React from "react";
import { Quote, ShieldCheck, Building2, Users } from "lucide-react";

const About = () => {
  return (
    <div className="bg-[#F7F7F5] min-h-screen pt-16 text-[#111111] font-satoshi">
      {/* Hero */}
      <section className="w-full px-6 md:px-12 lg:px-20 py-24 text-center bg-white border-b border-[#ECECEC]">
        <span className="inline-flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#D6A34A]">
          <span className="h-px w-6 sm:w-10 bg-[#D6A34A]" />
          About Us
          <span className="h-px w-6 sm:w-10 bg-[#D6A34A]" />
        </span>

        <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-black text-[#111111] tracking-[-0.03em] leading-tight">
          Built on Trust,<br className="sm:hidden" /> Driven by Innovation
        </h1>

        <p className="mt-6 max-w-4xl mx-auto text-base md:text-lg leading-8 text-[#757575] font-semibold">
          We simplify the home construction journey by connecting landowners and homeowners with certified architects, engineers, contractors, and secure milestone payments—making every building decision transparent, easy, and confident.
        </p>
      </section>

      {/* CEO Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Quote */}
        <div className="order-2 lg:order-1 space-y-6">
          <Quote
            size={80}
            strokeWidth={1.5}
            className="text-[#D6A34A] mb-2 size-14 sm:size-20"
          />

          <h2 className="text-lg sm:text-xl font-bold leading-relaxed text-[#4B4B4B] italic">
            "At the heart of our vision is a commitment to making home construction simple, transparent, and secure. We believe that building your dream home should be an exciting journey, not a chaotic process. By combining AI planning, secure escrow, and customer-first values, we strive to build confidence at every milestone."
          </h2>

          <div className="w-20 h-1 bg-[#D6A34A] mt-8 mb-6 rounded-full" />

          <div>
            <h3 className="text-2xl font-black text-[#111111]">
              Ranjan Kumar Ojha
            </h3>
            <p className="text-[#757575] text-sm uppercase tracking-wider font-bold mt-1">
              Founder & Managing Director
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center order-1 lg:order-2">
          <div className="p-2.5 rounded-2xl border border-[#D6A34A]/30 bg-white shadow-lg w-full max-w-[420px] hover:scale-[1.02] transition-transform duration-300">
            <div className="w-full aspect-[42/47] overflow-hidden rounded-xl border border-[#ECECEC]">
              <img
                src="/ranjan-sir-image.webp"
                alt="Ranjan Kumar Ojha, Managing Director"
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Project Section */}
      <section className="bg-white rounded-t-[40px] sm:rounded-t-[60px] overflow-hidden border-t border-[#ECECEC] py-16">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-12">
          {/* Left Image */}
          <div className="relative order-2 lg:order-1 px-4 lg:pl-10">
            <img
              src="/about-house.jpg"
              alt="Premium luxury home architecture concept"
              className="w-full h-64 sm:h-90 lg:h-[480px] object-cover rounded-2xl shadow-md border border-[#ECECEC]"
            />
          </div>

          {/* Right Content */}
          <div className="max-w-lg mx-auto px-5 pt-2 pb-8 order-1 lg:order-2 space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-[#111111] leading-tight tracking-[-0.03em]">
                Building Trust Through<br />Every Single Milestone
              </h2>
              <div className="w-16 h-1 bg-[#D6A34A] rounded-full mt-3" />
            </div>

            <p className="text-[#757575] leading-relaxed text-sm font-semibold">
              Our platform was created to bridge the trust gap between homeowners, local vendors, and logistics. Every blueprint is verified, every payment is protected in escrow, and every activity is live-streamed directly to you.
            </p>

            <div className="space-y-5 pt-2">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#D6A34A]/10 border border-[#D6A34A]/20 flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} className="text-[#D6A34A]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#111111]">100% Certified Listings</h4>
                  <p className="text-[#757575] text-xs mt-1 leading-relaxed">
                    Every general contractor and vendor undergoes a strict compliance audit.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#D6A34A]/10 border border-[#D6A34A]/20 flex items-center justify-center shrink-0">
                  <Users size={20} className="text-[#D6A34A]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#111111]">Customer Centric Design</h4>
                  <p className="text-[#757575] text-xs mt-1 leading-relaxed">
                    Formulated to ensure a stress-free, cost-efficient house construction experience.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#D6A34A]/10 border border-[#D6A34A]/20 flex items-center justify-center shrink-0">
                  <Building2 size={20} className="text-[#D6A34A]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#111111]">Future-Ready Telemetry</h4>
                  <p className="text-[#757575] text-xs mt-1 leading-relaxed">
                    Engineered with AI surveillance networks and digital ledger disbursements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;