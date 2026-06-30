import {
  Award,
  BadgeCheck,
  Boxes,
  Brain,
  Camera,
  Check,
  CircleDollarSign,
  DraftingCompass,
  Home,
  Network,
  Play,
  Sparkles,
  Star,
  Video,
} from "lucide-react";
import Link from "next/link";

const stats = [
  ["500+", "Projects managed"],
  ["12", "Active cities"],
  ["₹120 Cr", "GMV delivered"],
  ["4.9 ★", "Customer rating"],
];

const features = [
  {
    href: "/ai-planner",
    icon: Brain,
    title: "AI home planner",
    desc: "Answer simple lifestyle questions — our AI generates your home concept, room layout, and preliminary cost estimate in seconds.",
    tags: ["AI-powered", "Free"],
  },
  {
    href: "/designs",
    icon: DraftingCompass,
    title: "Architecture and design",
    desc: "2D floor plans, 3D elevations, structural drawings, electrical, plumbing, Vastu — all delivered digitally and approved online.",
    tags: ["3 free revisions"],
  },
  {
    href: "/live-monitor",
    icon: Video,
    title: "24×7 live cameras",
    desc: "HD cameras installed on Day 1 of construction. Watch your home being built from anywhere in the world — live, always.",
    tags: ["Live", "90-day archive"],
  },
  {
    href: "/materials",
    icon: Boxes,
    title: "Material selection",
    desc: "Browse 500+ verified materials — cement, tiles, kitchen, sanitary, paint, doors. BOQ cost updates instantly with each selection.",
    tags: ["500+ products"],
  },
  {
    href: "/payments",
    icon: CircleDollarSign,
    title: "Milestone payments",
    desc: "Pay only when physical milestones are certified by our engineer. No advance diversion. Full GST-compliant invoices auto-generated.",
    tags: ["100% transparent"],
  },
  {
    href: "/franchise",
    icon: Network,
    title: "Franchise network",
    desc: "50 cities by 2030. Become a franchise partner — exclusive territory, Grihabandhu brand and platform, 70% revenue share.",
    tags: ["₹25L entry"],
  },
];

const steps = [
  { title: "Register and submit land details", desc: "GPS-pinned plot, documents, budget — takes 10 minutes" },
  { title: "AI home planning questionnaire", desc: "Lifestyle questions → AI generates home concept" },
  { title: "Site visit and survey", desc: "Engineer surveys, soil testing, feasibility report" },
  { title: "Architecture and design approval", desc: "2D, 3D, structural — all approved online" },
  { title: "BOQ, pricing and finance", desc: "Transparent cost, home loan assistance, EMI options" },
  { title: "Digital agreement — construction begins", desc: "E-sign, PM assigned, cameras installed, work starts" },
  { title: "Live monitoring — daily reports", desc: "Watch every day on app. Daily engineer updates." },
  { title: "Interior and fit-out", desc: "Modular kitchen, tiles, paint, fixtures coordinated" },
  { title: "Smart home and solar setup", desc: "EV charging, solar, IoT, security systems" },
  { title: "Handover and annual maintenance", desc: "Completion certificate, warranty, AMC contract" },
];

const packages = [
  {
    name: "Essential",
    price: "₹25L+",
    desc: "Construction management only",
    points: ["Site engineer assigned", "Daily progress reports", "2 HD live cameras", "Basic 2D floor plans", "Milestone payments"],
  },
  {
    name: "Complete",
    price: "₹45L+",
    desc: "Design to handover — all included",
    points: ["Everything in Essential", "AI home planner", "3D design and walkthrough", "4 HD live cameras", "Home loan assistance", "Vastu advisory", "3 free design revisions"],
  },
  {
    name: "NRI Signature",
    price: "₹1.2Cr+",
    desc: "Fully managed remotely",
    points: ["Everything in Complete", "Dedicated project manager", "Interior and smart home", "NRI remittance support", "WhatsApp PM hotline", "Drone milestone videos", "AMC 2 years included"],
  },
];

const testimonials = [
  {
    name: "Sunil Agarwal",
    text: "I am in Dubai and my house in Ranchi is being built. I watch the cameras every morning with my chai. Grihabandhu is magic — total peace of mind.",
    loc: "Dubai UAE — Project in Ranchi",
    avatar: "SA",
  },
  {
    name: "Priya Devi",
    text: "I was scared of contractors stealing money. With Grihabandhu, I pay only after the milestone is certified with photos. Building my 3 BHK has been stress-free.",
    loc: "Muzaffarpur, Bihar",
    avatar: "PD",
  },
  {
    name: "Rahul Kumar",
    text: "The AI planner gave me a Vastu-compliant 4 BHK design in 2 minutes. The architect then refined it perfectly. From land to handover in 14 months — unbelievable.",
    loc: "Patna, Bihar",
    avatar: "RK",
  },
];

export default function MarketingPage() {
  return (
    <main className="bg-white pt-16 text-[#1a1a1a]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0d1b2a] py-16 text-white md:py-20">
        <div className="absolute -right-24 -top-24 size-[460px] rounded-full bg-[#1d9e75]/10" />
        <div className="absolute -bottom-28 -left-20 size-[340px] rounded-full bg-[#f5c842]/10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#5dcaa5]/30 bg-[#1d9e75]/15 px-4 py-1.5 text-[13px] font-medium text-[#5dcaa5]">
              <Award className="size-4" />
              India's #1 home construction platform
            </div>
            <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[1.15] md:text-[52px]">
              From Empty Land<br />to <span className="text-[#f5c842]">Happy Home</span> —<br />Everything Here.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#9ab8cc]">
              One platform. Every step. Architects, engineers, contractors, materials, finance — all managed for you with 24×7 live camera transparency.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="inline-flex items-center gap-2 rounded-lg bg-[#f5c842] px-6 py-3.5 text-base font-semibold text-[#0d1b2a] hover:bg-[#e6b820]" href="/ai-planner">
                <Sparkles className="size-4" />
                Start with AI planner
              </Link>
              <Link className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3.5 text-base font-semibold text-white hover:bg-white/15" href="/dashboard">
                <Home className="size-4" />
                View dashboard
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#7a9eba]">
              {["RERA registered", "GST compliant", "Bank approved", "Live cameras"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <BadgeCheck className="size-4 text-[#5dcaa5]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur">
            <div className="mb-3 flex items-center justify-between text-sm font-medium text-[#9fe1cb]">
              <span>Villa Ranchi · GRB-2026-0412</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#4ade80]">
                <span className="size-1.5 rounded-full bg-[#4ade80]" />
                LIVE
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["Front elevation", "GF column zone"].map((label) => (
                <div key={label} className="relative grid aspect-video place-items-center overflow-hidden rounded-lg bg-[#0a2337]">
                  <Camera className="size-8 text-white/15" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-black/60 px-2 py-1.5 text-[10px] text-[#9fe1cb]">
                    <span className="size-1.5 rounded-full bg-[#4ade80]" />
                    {label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-[#7a9eba]">
                <span>Construction progress</span>
                <span className="font-semibold text-[#f5c842]">42%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[42%] rounded-full bg-[#1d9e75]" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                ["₹42L", "Paid"],
                ["87", "Days on site"],
                ["14", "Workers today"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg bg-white/[0.06] p-3">
                  <div className="text-lg font-semibold text-[#f5c842]">{value}</div>
                  <div className="mt-1 text-[10px] text-[#7a9eba]">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-[#0f6e56] py-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 text-center md:grid-cols-4">
          {stats.map(([value, label], index) => (
            <div key={label} className={`px-5 py-2 ${index < stats.length - 1 ? "md:border-r md:border-white/15" : ""}`}>
              <div className="font-serif text-3xl font-bold text-white">{value}</div>
              <div className="mt-1 text-sm text-[#9fe1cb]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1d9e75]">What we offer</p>
          <h2 className="mt-2 font-serif text-4xl font-bold">Everything under one roof</h2>
          <p className="mt-3 text-[#718096]">Every stage of building your dream home managed professionally through one digital platform.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.title} href={feature.href} className="rounded-2xl border border-[#e8edf2] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#5dcaa5] hover:shadow-md">
                <span className="mb-4 grid size-12 place-items-center rounded-xl bg-[#e1f5ee] text-[#0f6e56]">
                  <Icon className="size-6" />
                </span>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#718096]">{feature.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {feature.tags.map((tag) => (
                    <span key={tag} className={`rounded-full px-3 py-1 text-xs font-medium ${tag.includes("entry") || tag.includes("500+") ? "bg-[#fffbeb] text-[#b8860b]" : "bg-[#e1f5ee] text-[#0f6e56]"}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#f0faf6] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1d9e75]">How it works</p>
            <h2 className="mt-2 font-serif text-4xl font-bold">From land to handover — 10 simple steps</h2>
            <p className="mt-4 max-w-lg text-[#718096]">You don't need to manage anyone. We manage everything. You just watch and approve.</p>
            <Link className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1d9e75] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0f6e56]" href="/ai-planner">
              <Play className="size-4" />
              Start your journey
            </Link>
          </div>
          <div className="rounded-2xl border border-[#e0ede7] bg-white px-6 py-3">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-4 border-b border-[#f0f4f8] py-4 last:border-b-0">
                <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold ${index === 0 ? "bg-[#e1f5ee] text-[#0f6e56]" : index === 1 ? "bg-[#1d9e75] text-white" : "bg-[#f1f5f9] text-[#718096]"}`}>
                  {index === 0 ? <Check className="size-4" /> : index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-[#718096]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1d9e75]">Customer stories</p>
          <h2 className="mt-2 font-serif text-4xl font-bold">Families who trusted us</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <article key={t.name} className="rounded-2xl border border-[#e8edf2] bg-[#f7f8fa] p-6">
              <div className="mb-3 flex text-[#f5c842]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="size-4 fill-current" />)}</div>
              <p className="text-sm leading-6 text-[#4a5568] italic">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-[#1d9e75] text-sm font-semibold text-white">
                  {t.avatar}
                </span>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-[#718096]">{t.loc}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-[#f0faf6] py-16">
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
      </section>

      {/* CTA BANNER */}
      <section className="bg-[#0f6e56] px-6 py-16 text-center text-white">
        <h2 className="font-serif text-4xl font-bold">Ready to build your dream home?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-[#9fe1cb]">Join 500+ families who are building with Grihabandhu — transparent, tech-driven, and trusted.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link className="rounded-lg bg-[#f5c842] px-6 py-3 font-semibold text-[#0d1b2a]" href="/ai-planner">
            Start AI planner — free
          </Link>
          <Link className="rounded-lg border border-white/30 bg-white/10 px-6 py-3 font-semibold" href="/contact">
            Talk to an expert
          </Link>
        </div>
      </section>
    </main>
  );
}
