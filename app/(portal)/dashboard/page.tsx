import { Suspense } from "react";
import {
  AlertCircle,
  Check,
  Clock,
  Download,
  HardHat,
  Phone,
  ShieldCheck,
  Users,
  Video,
  CreditCard,
  FolderOpen,
  Boxes,
  FileText,
  HelpCircle,
  TrendingUp,
  Calendar,
} from "lucide-react";
import Link from "next/link";

import { getLiveTelemetry } from "@/lib/live-telemetry";
import { DEFAULT_PROJECT_ID } from "@/lib/server/project-context";
import { getProjectSummary } from "@/lib/server/repositories";

export default async function DashboardPage() {
  const summary = await getProjectSummary(DEFAULT_PROJECT_ID);

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* HEADER ACTIONS */}
      {/* <div className="flex justify-end">
        <button
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f6e56] hover:bg-[#0c5945] text-white px-5 h-10 text-sm font-semibold transition shadow-lg shadow-[#0f6e56]/10 hover:shadow-xl cursor-pointer border-none"
          type="button"
        >
          <Download className="size-4 text-green-200" />
          Download report
        </button>
      </div> */}

      {/* ALERT STRIP */}
      {/* <div className="flex gap-3 rounded-2xl border border-[#65d1a9] bg-[#f4fcf8] px-4 py-3.5 text-sm text-[#0f6e56]">
        <AlertCircle className="mt-0.5 size-4 shrink-0" />
        <p>{summary.project.alertText}</p>
      </div> */}

      {/* KPI METRIC CARDS */}
      <section className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4 -mt-2 sm:-mt-4">
        <MetricCard
          label="Overall progress"
          value={summary.metrics.overallProgress}
          sub="+6% this month"
          icon={TrendingUp}
          color="text-[#0ea5e9]"
        />
        <MetricCard
          label="Days on site"
          value={summary.metrics.daysOnSite}
          sub={`${summary.project.daysRemaining} days remaining`}
          icon={Calendar}
          color="text-[#f97316]"
        />
        <MetricCard
          label="Amount paid"
          value={summary.metrics.amountPaid}
          sub={`of ${summary.metrics.totalBudget} total`}
          icon={CreditCard}
          color="text-[#10b981]"
        />
        <Suspense fallback={
          <MetricCard
            label="Catalog SKUs"
            value={summary.metrics.catalogSkus.toString()}
            sub="Loading live camera status..."
            icon={Boxes}
            color="text-[#ec4899]"
          />
        }>
          <CatalogSkuCard skuCount={summary.metrics.catalogSkus} />
        </Suspense>
      </section>

      {/* MAIN CONTENT GRID */}
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-[1fr_0.82fr]">
        <div className="space-y-4 sm:space-y-5">
          {/* MILESTONES CARD */}
          <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-lg shadow-slate-100/50">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <h2 className="font-serif text-base font-bold text-[#102a43] sm:text-lg">Construction milestones</h2>
              <span className="shrink-0 rounded-full bg-[#e8faf3] px-3 py-1 text-xs font-semibold text-[#1d9e75]">{summary.project.progressPercent}% complete</span>
            </div>
            <div className="space-y-3.5">
              {summary.milestones.map((milestone, index) => (
                <div key={milestone.title} className="flex items-start gap-3 border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0 sm:gap-4">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold ${milestone.status === "Done" ? "bg-[#e6f6ed] text-[#0f6e56]" : milestone.status === "Active" ? "bg-[#1d9e75] text-white animate-pulse" : "bg-slate-100 text-slate-400"}`}>
                    {milestone.status === "Done" ? <Check className="size-4" /> : milestone.status === "Active" ? <HardHat className="size-4" /> : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-[#102a43]">{milestone.title}</div>
                    <div className="mt-1 text-xs text-slate-400">{milestone.date}</div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs ${milestone.status === "Done" ? "bg-[#e8faf3] text-[#1d9e75]" : milestone.status === "Active" ? "bg-[#eff6ff] text-[#1d4ed8]" : "bg-slate-100 text-slate-500"}`}>
                    {milestone.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-2">
              <div className="mb-2 flex justify-between text-xs font-medium text-slate-500">
                <span>Overall progress</span>
                <span className="font-bold text-[#0f6e56]">{summary.project.progressPercent}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-[#0f6e56]" style={{ width: `${summary.project.progressPercent}%` }} />
              </div>
            </div>
          </div>

          {/* SITE REPORT CARD */}
          <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-lg shadow-slate-100/50">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <h2 className="font-serif text-base font-bold text-[#102a43] sm:text-lg">Today&apos;s site report</h2>
              <span className="text-xs font-medium text-slate-400">26 Jun 2026</span>
            </div>
            <Suspense fallback={<ReportRow icon={Users} label="Workers on site today" value="Loading..." />}>
              <WorkersReportRow />
            </Suspense>
            <ReportRow icon={HardHat} label="Work done today" value="Shuttering GF columns" />
            <ReportRow icon={Clock} label="Weather" value="Sunny - no delay" />
            <ReportRow icon={ShieldCheck} label="Quality check" value="All passed" />
          </div>
        </div>

        {/* SIDE PANEL */}
        <aside className="space-y-5">
          {/* PROJECT TEAM CARD */}
          <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-lg shadow-slate-100/50">
            <div className="mb-4 border-b border-slate-100 pb-4 font-serif text-base font-bold text-[#102a43] sm:text-lg">Your project team</div>
            {summary.team.map((member) => (
              <div key={member.id} className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-b-0 last:pb-0">
                <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#1d9e75] to-[#34d399] text-xs font-bold text-white shadow-lg shrink-0">{member.initials}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-[#102a43]">{member.name}</div>
                  <div className="text-xs text-slate-400">{member.role}</div>
                </div>
                <button
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-solid border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-[#65d1a9] hover:bg-[#f4fcf8] hover:text-[#0f6e56]"
                  type="button"
                >
                  <Phone className="size-3" />
                  Call
                </button>
              </div>
            ))}
          </div>

          {/* QUICK ACTIONS CARD */}
          <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-lg shadow-slate-100/50">
            <div className="mb-4 border-b border-slate-100 pb-4 font-serif text-base font-bold text-[#102a43] sm:text-lg">Quick actions</div>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Live cameras", href: "/live-monitor", icon: Video },
                { label: "Make payment", href: "/payments", icon: CreditCard },
                { label: "View drawings", href: "/designs", icon: FolderOpen },
                { label: "Materials", href: "/materials", icon: Boxes },
                { label: "Documents", href: "/dashboard", icon: FileText },
                { label: "Support", href: "/contact", icon: HelpCircle },
              ].map((act) => {
                const ActIcon = act.icon;
                return (
                  <Link
                    key={act.label}
                    href={act.href}
                    className="group flex flex-col items-center justify-center gap-2 p-3.5 rounded-xl border border-slate-100 hover:-translate-y-0.5 hover:border-[#65d1a9] hover:shadow-md text-center transition-all"
                  >
                    <span className="flex size-10 items-center justify-center rounded-lg bg-[#e6f6ed] text-[#0f6e56]">
                      <ActIcon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-[11px] font-semibold leading-tight text-slate-600 group-hover:text-[#0f6e56]">{act.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

function MetricCard({
  label,
  value,
  sub,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Left: Raw Icon */}
      <div className="shrink-0 flex items-center justify-center p-1">
        <Icon className={`h-8 w-8 stroke-[1.5] ${color}`} />
      </div>

      {/* Right: Text details aligned right */}
      <div className="flex flex-col items-end text-right min-w-0">
        <span className="text-2xl font-bold text-slate-800 leading-none">{value}</span>
        <span className="text-xs font-semibold text-slate-400 mt-1.5 truncate max-w-full">{label}</span>
        {sub && <span className="text-[10px] font-medium text-slate-400/80 mt-1 truncate max-w-full" title={sub}>{sub}</span>}
      </div>
    </div>
  );
}

async function CatalogSkuCard({ skuCount }: { skuCount: number }) {
  const telemetry = await getLiveTelemetry();

  return (
    <MetricCard
      label="Catalog SKUs"
      value={skuCount.toString()}
      sub={`${telemetry.activeCameras} live cameras active`}
      icon={Boxes}
      color="text-[#ec4899]"
    />
  );
}

async function WorkersReportRow() {
  const telemetry = await getLiveTelemetry();

  return <ReportRow icon={Users} label="Workers on site today" value={`${telemetry.laborPresent} workers`} />;
}

function ReportRow({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 py-3.5 text-sm last:border-b-0">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e6f6ed] text-[#0f6e56]">
        <Icon className="size-4" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1 font-medium text-slate-500">{label}</span>
      <strong className="text-right text-sm font-bold text-[#102a43]">{value}</strong>
    </div>
  );
}
