import React from "react";
import { Quote, ShieldCheck, Building2, Users } from "lucide-react";

const About = () => {
  return (
    <div className="mt-16">
      {/* Hero */}

<section className="w-full px-6 md:px-12 lg:px-20 py-8 sm:py-10 text-center bg-white">
  <span className="inline-flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#15936f]">
    <span className="h-px w-6 sm:w-10 bg-[#15936f]" />
    About Us
    <span className="h-px w-6 sm:w-10 bg-[#15936f]" />
  </span>

  <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f5b4d]">
    Built on Trust,

    Driven by Innovation
  </h1>

  <p className="mt-6 max-w-4xl mx-auto text-base md:text-lg leading-8 text-gray-600">
    We simplify the real estate journey by connecting buyers, sellers, and
    trusted developers through verified listings, complete transparency, and
    innovative technology—making every property decision easier and more
    confident.
  </p>
</section>

      {/* CEO Section */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-10 grid lg:grid-cols-2 gap-10 items-center">

        {/* Quote */}
        <div className="order-2 lg:order-1">
          <Quote
            size={80}
            strokeWidth={1.5}
            className="text-[#0f5b4d] mb-6 size-14 sm:size-20"
          />

          <h2 className="text-lg sm:text-xl font-bold leading-tight text-gray-800">
            At the heart of our vision is a commitment to making real estate simple,
            transparent, and accessible for everyone. We believe that finding the perfect
            home should be an exciting journey, not a complicated process. By combining
            innovation, trust, and customer-first values, we strive to create a platform
            where every property is verified, every decision is informed, and every customer
            feels confident in building their future with us.
          </h2>

          <div className="w-20 h-1  bg-[#0f5b4d]  mt-10 mb-8 rounded-full" />

          <h3 className="text-2xl font-semibold text-gray-900">
            Ranjan Kumar Ojha
          </h3>

          <p className="text-gray-500 text-lg">
            Managing Director
          </p>
        </div>

        {/* Image */}

        <div className="flex justify-center order-1 lg:order-2">
          <div className="p-[10px] rounded-xl border-2 border-[#0f5b4d] bg-transparent w-full max-w-[420px]">
            <div className="w-full aspect-42/47 overflow-hidden rounded-lg">
              <img
                src="/ranjan-sir-image.webp"
                alt="CEO"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>


      {/* About Project */}
      <section className="bg-white rounded-t-[40px] sm:rounded-t-[70px] overflow-hidden mt-4 py-6">
        <div className="grid lg:grid-cols-2 items-center gap-8">

          {/* Left Image */}
          <div className="relative order-2 lg:order-1 px-6 lg:pl-10 lg:pr-0">
            <img
              src="/about-house.jpg"
              alt="Luxury House"
              className="w-full h-64 sm:h-80 lg:h-[500px] object-cover rounded-sm"
            />
          </div>

          {/* Right Content */}
          <div className="max-w-lg mx-auto px-5 lg:px-8 pt-2 pb-8 order-1 lg:order-2">

            <h2 className="text-2xl lg:text-3xl font-bold text-[#0f5b4d] leading-tight">
              Building Trust Through
              <br />
              Every Property
            </h2>

            <div className="w-16 h-1 bg-[#0f5b4d] rounded-full mt-3" />

            <p className="mt-4 text-gray-600 leading-7 text-sm">
              Our platform was created to bridge the gap between buyers,
              sellers, and trusted developers. Every listing is verified,
              every interaction is transparent, and every feature is designed
              to simplify your real estate journey.
            </p>

            <div className="space-y-4 mt-6">

              <div className="flex gap-3 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#0f5b4d]/10 flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} className="text-[#0f5b4d]" />
                </div>

                <div>
                  <h4 className="font-semibold text-base">Trusted Listings</h4>
                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    Every property undergoes a strict verification process.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#0f5b4d]/10 flex items-center justify-center shrink-0">
                  <Users size={20} className="text-[#0f5b4d]" />
                </div>

                <div>
                  <h4 className="font-semibold text-base">Customer First</h4>
                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    Designed to deliver a seamless buying and selling experience.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#0f5b4d]/10 flex items-center justify-center shrink-0">
                  <Building2 size={20} className="text-[#0f5b4d]" />
                </div>

                <div>
                  <h4 className="font-semibold text-base">Future Ready</h4>
                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    Built with modern technologies for a secure platform.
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