import {
  Briefcase,
  Building2,
  Camera,
  IndianRupee,
  Calendar,
  Sparkles,
  Star,
  Users,
  Play,
  Check,
  Home,
  LayoutDashboard
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  STATS as stats,
  FEATURES as features,
  STEPS as steps,
  PACKAGES as packages,
  TESTIMONIALS as testimonials
} from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function MarketingPage() {
  return (
    <main className="bg-white pt-18 text-[#1a1a1a]">
      {/* HERO SECTION */}
      <section className=" relative overflow-hidden  pt-6 md:pt-6">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-green-100/20 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-[#e1f5ee]/15 to-transparent blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-1.5">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">

            {/* Left Column (Text contents) */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div>

                {/* Title */}
                <h1 className="mt-6 font-serif text-3xl sm:text-[40px] md:text-[46px] font-bold leading-[1.15] text-[#0d1b2a] tracking-tight">
                  From Empty Land <br className="hidden md:inline" />
                  to <span className="text-[#0f6e56]">Happy Home</span> — <br className="hidden md:inline" />
                  Everything Here.
                </h1>

                {/* Description */}
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-500 md:text-base">
                  One platform. Every step. Architects, engineers, contractors, materials, finance — all managed for you with 24×7 live camera transparency.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full max-w-md sm:max-w-none">
                  <Link
                    href="/ai-planner"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f6e56] px-6 py-2.5 text-base font-semibold text-white shadow-lg shadow-[#0f6e56]/10 transition hover:bg-[#0c5945] hover:shadow-xl w-full sm:w-auto"
                  >
                    <Sparkles className="h-5 w-5 text-green-200" />
                    <span className="text-white">Start with AI planner</span>
                  </Link>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0f6e56]/30 bg-white px-6 py-2.5 text-base font-semibold text-[#0f6e56] shadow-sm transition hover:bg-[#e6f6ed]/30 w-full sm:w-auto"
                  >
                    <LayoutDashboard className="h-5 w-5 text-[#0f6e56]" />
                    <span>View dashboard</span>
                  </Link>
                </div>

                {/* Highlights */}
                <div className="mt-10  mb-4 sm:mb-10 relative flex flex-wrap items-center gap-y-3 gap-x-6 text-sm font-semibold text-slate-500">
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0f6e56]/10 text-[#0f6e56]">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </div>
                    <span>RERA registered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0f6e56]/10 text-[#0f6e56]">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </div>
                    <span>GST compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0f6e56]/10 text-[#0f6e56]">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </div>
                    <span>Bank approved</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0f6e56]/10 text-[#0f6e56]">
                      <Check className="h-3.5 w-3.5 stroke-3" />
                    </div>
                    <span>Live cameras</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Floating live card) */}
            <div className="lg:col-span-6 lg:pl-4 -mt-4 sm:mt-6 mb-10 w-full max-w-lg mx-auto lg:max-w-none">
              <div className="rounded-[32px] border border-slate-100 bg-white p-5 shadow-2xl shadow-[#0f6e56]/15 ring-1 ring-slate-100/50 md:p-7">
                {/* Header */}
                <div className="mb-6 flex flex-row items-center justify-between gap-2">
                  <span className="text-base sm:text-lg font-bold text-slate-800 truncate" title="Villa Ranchi · GRB-2026-0412">Villa Ranchi · GRB-2026-0412</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f6e56] shrink-0">
                    <span className="h-2 w-2 rounded-full bg-[#0f6e56] animate-pulse" />
                    LIVE
                  </span>
                </div>

                {/* Viewports */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Front elevation */}
                  <div className="group relative flex aspect-[5/4] flex-col justify-between overflow-hidden rounded-2xl bg-[#eff3f0] p-2 sm:p-3 text-center transition hover:shadow-md border border-transparent hover:border-green-200">
                    <div className="flex flex-1 items-center justify-center text-[#0f6e56]">
                      <Camera className="h-8 w-8 sm:h-12 sm:w-12 stroke-[1.5]" />
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 flex items-center gap-1 sm:gap-1.5 rounded-lg bg-white/95 px-1.5 py-1 sm:px-2.5 sm:py-1.5 text-left text-xs sm:text-sm font-bold text-slate-700 shadow-sm">
                      <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-[#0f6e56] shrink-0" />
                      <span className="truncate">Front elevation</span>
                    </div>
                  </div>

                  {/* GF column zone */}
                  <div className="group relative flex aspect-[5/4] flex-col justify-between overflow-hidden rounded-2xl bg-[#eff3f0] p-2 sm:p-3 text-center transition hover:shadow-md border border-transparent hover:border-green-200">
                    <div className="flex flex-1 items-center justify-center text-[#0f6e56]">
                      <Camera className="h-8 w-8 sm:h-12 sm:w-12 stroke-[1.5]" />
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 flex items-center gap-1 sm:gap-1.5 rounded-lg bg-white/95 px-1.5 py-1 sm:px-2.5 sm:py-1.5 text-left text-xs sm:text-sm font-bold text-slate-700 shadow-sm">
                      <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-[#0f6e56] shrink-0" />
                      <span className="truncate">GF column zone</span>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-base font-semibold">
                    <span className="text-slate-500">Construction progress</span>
                    <span className="text-[#0f6e56] font-bold text-lg">56%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[56%] rounded-full bg-[#0f6e56]" />
                  </div>
                </div>

                {/* Metrics */}
                <div className="mt-6 grid grid-cols-3 gap-1.5 sm:gap-3">
                  {/* Paid */}
                  <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 rounded-2xl border border-slate-300 bg-[#fcfdfc] p-2 sm:p-4 text-center sm:text-left min-w-0">
                    <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#e6f6ed] text-[#0f6e56]">
                      <span className="text-base sm:text-xl font-bold">₹</span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-lg font-bold text-slate-800 leading-none truncate">₹42L</div>
                      <div className="text-[9px] sm:text-xs font-semibold text-slate-400 mt-1 sm:mt-1.5 leading-none truncate">Paid</div>
                    </div>
                  </div>

                  {/* Days on site */}
                  <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 rounded-2xl border border-slate-300 bg-[#fcfdfc] p-2 sm:p-4 text-center sm:text-left min-w-0">
                    <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#e6f6ed] text-[#0f6e56]">
                      <Calendar className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-lg font-bold text-slate-800 leading-none truncate">87</div>
                      <div className="text-[9px] sm:text-xs font-semibold text-slate-400 mt-1 sm:mt-1.5 leading-none truncate">Days on site</div>
                    </div>
                  </div>

                  {/* Workers today */}
                  <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 rounded-2xl border border-slate-300 bg-[#fcfdfc] p-2 sm:p-4 text-center sm:text-left min-w-0">
                    <div className="flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#e6f6ed] text-[#0f6e56]">
                      <Users className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-lg font-bold text-slate-800 leading-none truncate">14</div>
                      <div className="text-[9px] sm:text-xs font-semibold text-slate-400 mt-1 sm:mt-1.5 leading-none truncate">Workers today</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Hero house image */}
        <div className="relative z-0 -mt-16 sm:-mt-28 md:-mt-44">
          <div
            className="w-full max-w-[61.5rem]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, #000 98%, transparent 100%), linear-gradient(to top, #000 92%, transparent 100%), linear-gradient(to bottom, #000 78%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, #000 98%, transparent 100%), linear-gradient(to top, #000 92%, transparent 100%), linear-gradient(to bottom, #000 78%, transparent 100%)",
              WebkitMaskComposite: "source-in, source-in",
              maskComposite: "intersect, intersect",
            }}
          >
            <Image
              src="/hero-image.png"
              alt="Modern villa built with Grihabandhu"
              width={1536}
              height={1024}
              priority
              className="h-[16rem] sm:h-[22rem] w-full select-none object-cover object-bottom md:h-[36rem]"
            />
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="relative z-20 mx-auto -mt-20 sm:-mt-24 max-w-7xl px-4 sm:px-6">
        <div className="rounded-[22px] sm:rounded-[28px] border border-slate-200 bg-white p-3 shadow-xl shadow-slate-100/50 md:p-5">
          <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-4 md:gap-4">
            {stats.map(([value, label], index) => {
              const icons = [Briefcase, Building2, IndianRupee, Star];
              const Icon = icons[index] ?? Briefcase;
              return (
                <div
                  key={label}
                  className={`flex items-center gap-2 sm:gap-4 px-1.5 sm:px-4 py-1.5 sm:py-1 min-w-0 ${index > 0 ? "md:border-l md:border-slate-100" : ""} ${index % 2 === 1 ? "border-l border-slate-100 max-sm:border-l-0" : ""}`}
                >
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#e6f6ed] text-[#0f6e56]">
                    <Icon className={`h-6 w-6 sm:h-8 sm:w-8 stroke-[1.75] ${index === 3 ? "fill-[#0f6e56]" : ""}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-lg sm:text-xl font-bold text-slate-900 md:text-2xl truncate">{value}</div>
                    <div className="text-[10px] sm:text-xs font-medium text-slate-400 truncate sm:whitespace-normal">{label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section className="relative overflow-hidden bg-gradient py-16 mt-10">
        <div className="relative mx-auto max-w-[1400px] px-6">
          {/* Heading */}
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#15936f]">
              <span className="h-px w-10 bg-[#15936f]" />
              WHAT WE OFFER
              <span className="h-px w-10 bg-[#15936f]" />
            </span>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#111827] md:text-5xl">
              Everything under{" "}
              <span className="relative text-[#12805b]">
                one Roof
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 18"
                  fill="none"
                >
                  <path
                    d="M3 14C50 3 140 3 197 13"
                    stroke="#12805b"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm md:text-base leading-relaxed md:leading-7 text-gray-500">
              Every stage of building your dream home managed professionally
              through one digital platform.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="group flex gap-3 rounded-xl border border-[#E8F0EC] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#65d1a9] hover:shadow-lg"
                >
                  {/* Icon */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#E3F8EF] text-[#0F6E56]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    {/* Title */}
                    <h3 className="text-base font-semibold text-[#111827]">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-1 text-xs leading-5 text-[#6B7280]">
                      {feature.desc}
                    </p>

                    {/* Tags */}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {feature.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${tag.includes("entry") || tag.includes("500+")
                            ? "bg-[#FFF6DD] text-[#C08A00]"
                            : "bg-[#E7F9F2] text-[#11785C]"
                            }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative overflow-hidden py-12">
        <div className="mx-auto  px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">


            {/* Left Hero Card */}
            <div className="relative overflow-hidden rounded-3xl border border-gray-300 bg-gradient-to-br from-[#f8fffc] via-white to-[#eef8f5]">
              <div className="relative flex h-full flex-col justify-between lg:flex-row">

                {/* Content */}
                <div className="relative z-20 flex w-full flex-1 flex-col justify-start p-6 sm:p-8 lg:pr-12 lg:pt-12">

                  <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#15936f]">
                    <span className="h-px w-10 bg-[#15936f]" />
                    How It Works
                    <span className="h-px w-10 bg-[#15936f]" />
                  </span>

                  <h2 className="mt-4 w-full font-serif text-3xl md:text-4xl font-bold leading-tight text-[#102a43]">
                    From Land to{" "}
                    <span className="text-[#1d9e75]">Handover</span>
                    <span className="block">
                      in 10 Simple Steps
                    </span>
                  </h2>

                  <p className="mt-4 w-full max-w-2xl text-sm leading-7 text-slate-500">
                    From planning and approvals to construction and handover, our experts
                    manage everything while you monitor every milestone. Stay informed with
                    complete transparency, expert guidance, quality assurance, and timely
                    updates throughout your entire home-building journey.
                  </p>

                  <Button
                    asChild
                    className="mt-6 h-auto w-fit gap-2 rounded-xl bg-[#0f6e56] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f6e56]/10 hover:bg-[#0c5945] hover:shadow-xl"
                  >
                    <Link href="/ai-planner">
                      <Play className="h-4 w-4 text-green-200" />
                      <span className="text-white">Start the Journey</span>
                    </Link>
                  </Button>

                </div>

                {/* House Image (Unchanged) */}
                <div className="relative flex w-full flex-1 items-center justify-center lg:items-end lg:justify-end h-48 sm:h-64 lg:h-auto overflow-hidden lg:overflow-visible">

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 lg:bottom-8 lg:right-8 lg:translate-x-0 h-10 w-60 rounded-full bg-black/10 blur-2xl" />

                  <Image
                    src="/hero-image-2.png"
                    alt="Modern House"
                    width={1400}
                    height={760}
                    priority
                    className="relative z-10 w-full object-contain object-bottom transition duration-500 mr-0 mb-4 scale-[1.1] lg:mr-44 lg:mb-24 lg:scale-[1.9]"
                  />

                </div>

              </div>
            </div>
            {/* Right Section */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg">

              <div className="mb-4 flex flex-row items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-[#102a43]">
                    Construction Journey
                  </h3>

                  <p className="text-sm text-slate-500">
                    Track every stage from registration to handover
                  </p>
                </div>

                <div className="shrink-0 rounded-full bg-[#e8faf3] px-3 py-1 text-xs font-semibold text-[#1d9e75]">
                  10 Steps
                </div>
              </div>

              <div className="space-y-2">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className={`group flex gap-3 rounded-xl border p-3 transition ${index === 0
                      ? "border-[#1d9e75] bg-[#f4fcf8]"
                      : "border-slate-100 hover:border-[#1d9e75]/30"
                      }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${index === 0
                        ? "bg-[#1d9e75] text-white"
                        : "bg-slate-100 text-slate-700 group-hover:bg-[#1d9e75] group-hover:text-white"
                        }`}
                    >
                      {index + 1}
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[#102a43]">
                        {step.title}
                      </h4>

                      <p className="mt-0.5 text-xs leading-5 text-slate-500">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">

          {/* Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#15936f]">
              <span className="h-px w-10 bg-[#15936f]" />
              TESTIMONIAL
              <span className="h-px w-10 bg-[#15936f]" />
            </span>

            <h2 className="mt-4 font-serif text-3xl md:text-4xl font-bold text-[#102A43]">
              Families Who Trusted Us
            </h2>

            <p className="mt-3 text-sm md:text-base text-[#64748B]">
              Real stories from homeowners who built their dream homes with
              Grihabandhu.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="group relative overflow-hidden rounded-3xl border border-[#E8F0EC] bg-white p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#1D9E75]/40 hover:shadow-2xl"
              >
                {/* Decorative Circle */}
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#1D9E75]/5 transition group-hover:scale-125" />

                {/* Quote */}
                <div className="mb-4 sm:mb-5 text-4xl sm:text-5xl font-serif leading-none text-[#1D9E75]/20">
                  "
                </div>

                {/* Rating */}
                <div className="mb-4 flex gap-1 text-[#F4B400]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-current"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="relative z-10 text-sm sm:text-[15px] leading-relaxed sm:leading-7 text-[#475569]">
                  {t.text}
                </p>

                {/* Footer */}
                <div className="mt-6 flex flex-row items-center justify-between gap-2">

                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">

                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1D9E75] to-[#34D399] text-xs sm:text-sm font-bold text-white shadow-lg">
                      {t.avatar}
                    </div>

                    <div className="min-w-0">
                      <h4 className="truncate text-sm sm:text-base font-semibold text-[#102A43]">
                        {t.name}
                      </h4>

                      <p className="truncate text-xs sm:text-sm text-[#64748B]" title={t.loc}>
                        {t.loc}
                      </p>
                    </div>

                  </div>

                  <div className="shrink-0 rounded-full bg-[#E8FAF3] px-2.5 py-1 sm:px-3 text-[10px] sm:text-xs font-semibold text-[#1D9E75]">
                    Verified
                  </div>

                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* PRICING */}
      {/* <section className="bg-[#f0faf6] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1d9e75]">Pricing</p>
            <h2 className="mt-2 font-serif text-4xl font-bold">Transparent, all-inclusive packages</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {packages.map((pkg, index) => (
              <article key={pkg.name} className={`relative rounded-2xl border bg-white p-7 flex flex-col ${index === 1 ? "border-[#1d9e75]" : "border-[#e8edf2]"}`}>
                {index === 1 && <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d9e75] px-4 py-1 text-xs font-semibold text-white">Most popular</span>}
                {index === 2 && <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5c842] text-[#0d1b2a] px-4 py-1 text-xs font-semibold">NRI Premium</span>}
                <p className="text-sm font-semibold text-[#718096]">{pkg.name}</p>
                <div className="mt-2 font-serif text-4xl font-bold">{pkg.price}</div>
                <p className="mt-1 text-sm text-[#718096]">{pkg.desc}</p>
                <div className="my-5 h-px bg-[#e8edf2]" />
                <div className="space-y-3 flex-1">
                  {pkg.points.map((point) => (
                    <div key={point} className="flex items-center gap-2 text-sm text-[#4a5568]">
                      <Check className="size-4 text-[#1d9e75]" />
                      {point}
                    </div>
                  ))}
                </div>
                <Link className={`mt-6 inline-flex w-full justify-center rounded-lg px-4 py-3 text-sm font-semibold ${index === 2 ? "bg-[#f5c842] text-[#0d1b2a]" : index === 1 ? "bg-[#1d9e75] text-white" : "border border-[#1d9e75] text-[#0f6e56]"}`} href={index === 2 ? "/contact" : "/ai-planner"}>
                  Start now
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA BANNER */}
      <section className="bg-[#0f6e56] px-6 py-16 text-center text-white">
        <h2 className="font-serif text-3xl md:text-4xl font-bold">Ready to build your dream home?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm md:text-base text-[#9fe1cb]">Join 500+ families who are building with Grihabandhu — transparent, tech-driven, and trusted.</p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 w-full max-w-md sm:max-w-none mx-auto">
          <Link className="rounded-lg bg-[#f5c842] px-6 py-3 font-semibold text-[#0d1b2a] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#f8d465] hover:shadow-xl w-full sm:w-auto text-center" href="/ai-planner">
            Start AI planner — free
          </Link>
          <Link className="rounded-lg border border-white/30 bg-white/10 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/20 w-full sm:w-auto text-center" href="/contact">
            Talk to an expert
          </Link>
        </div>
      </section>
    </main>
  );
}