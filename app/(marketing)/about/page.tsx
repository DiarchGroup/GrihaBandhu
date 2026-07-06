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
          <div className="-mb-6 sm:-mb-8 text-7xl sm:text-8xl lg:text-9xl font-serif leading-none text-[#1D9E75]/90">
            "
          </div>
          <h2 className="text-lg sm:text-lg  leading-tight text-gray-700">
            At the heart of our vision is a commitment to transforming the construction
            industry through innovation, transparency, and collaboration. We believe that
            every construction project deserves complete visibility, seamless
            communication, and efficient execution. Our goal is to empower clients,
            builders, architects, engineers, site supervisors, and project teams with a
            unified platform that simplifies project management, streamlines workflows,
            and enables informed decision-making. By integrating AI-powered planning,
            real-time project tracking, secure document management, and milestone-based
            payments, we are building a future where every project is managed with
            confidence, accountability, and excellence.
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
          <div className="p-[10px] rounded-full border-2 border-[#0f5b4d] bg-transparent w-full max-w-[420px]">
            <div className="w-full aspect-42/47 overflow-hidden rounded-full">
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
      <section className="relative mt-10 overflow-hidden rounded-t-[40px] bg-gradient-to-b from-[#f4faf7] to-white py-14 sm:rounded-t-[70px] sm:py-20">
        {/* soft background accents */}
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0f5b4d]/5 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#1D9E75]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">

          {/* Left Image */}
          <div className="relative order-2 lg:order-1">
            {/* decorative offset frame */}
            <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-3xl border-2 border-[#0f5b4d]/20 lg:block" />

            <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-[#0f5b4d]/10">
              <img
                src="/about-house.jpg"
                alt="Luxury House"
                className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80 lg:h-[520px]"
              />
            </div>

          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0f5b4d]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f5b4d]">
              About the Platform
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#0f5b4d] lg:text-4xl">
              Building Trust Through
              <br />
              Every Property
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#0f5b4d] to-[#1D9E75]" />

            <p className="mt-6 leading-8 text-gray-600">
              Our platform brings every stage of the construction lifecycle into one
              intelligent workspace — from project planning and live site monitoring to
              AI-assisted workflows, drawing management, material cost estimation, and
              milestone-based payments — enabling seamless collaboration between clients,
              builders, architects, engineers, and finance teams.
            </p>

            <div className="mt-8 space-y-3">
              {[
                {
                  icon: ShieldCheck,
                  title: "Secure Project Data",
                  desc: "Protecting drawings, payment records, and documents with enterprise-grade security and audit trails.",
                },
                {
                  icon: Users,
                  title: "Connected Collaboration",
                  desc: "Empowering clients, architects, engineers, builders, and finance teams to work as one unified team.",
                },
                {
                  icon: Building2,
                  title: "AI-Powered & Scalable",
                  desc: "Intelligent automation, real-time tracking, and a scalable architecture that grows with you.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group flex items-start gap-4 rounded-2xl border border-transparent bg-white/70 p-4 transition-all hover:border-[#0f5b4d]/15 hover:bg-white hover:shadow-md hover:shadow-[#0f5b4d]/5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f5b4d]/10 text-[#0f5b4d] transition-colors group-hover:bg-[#0f5b4d] group-hover:text-white">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-900">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-gray-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;