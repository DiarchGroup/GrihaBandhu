import { Suspense } from "react";
import { AlertCircle, Check, Clock, Download, HardHat, Phone, ShieldCheck, Users, Video, CreditCard, FolderOpen, Boxes, FileText, HelpCircle } from "lucide-react";
import Link from "next/link";

import { getLiveTelemetry } from "@/lib/live-telemetry";
import { DEFAULT_PROJECT_ID } from "@/lib/server/project-context";
import { getProjectSummary } from "@/lib/server/repositories";

export default async function DashboardPage() {
  const summary = await getProjectSummary(DEFAULT_PROJECT_ID);

  return (
    <div className="space-y-6">
      {/* HEADER WITH DASHBOARD TITLE */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1a1a1a]">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Good morning, {summary.project.customerName.split(" ")[0]} · {summary.project.projectName} · Project {summary.project.id} · Last updated{" "}
            {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(summary.project.lastUpdatedAt))}
          </p>
        </div>
        <button 
          className="inline-flex items-center gap-2 rounded-lg bg-[#1d9e75] hover:bg-[#0f6e56] text-white px-4 h-10 text-sm font-semibold transition-colors cursor-pointer border-none shadow-sm" 
          type="button"
        >
          <Download className="size-4" />
          Download report
        </button>
      </div>

      {/* ALERT STRIP */}
      <div className="flex gap-3 rounded-lg border border-[#5dcaa5] bg-[#e1f5ee] px-4 py-3.5 text-sm text-[#0f6e56]">
        <AlertCircle className="mt-0.5 size-4 shrink-0" />
        <p>{summary.project.alertText}</p>
      </div>

      {/* KPI METRIC CARDS */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Overall progress" value={summary.metrics.overallProgress} sub="+6% this month" />
        <MetricCard label="Days on site" value={summary.metrics.daysOnSite} sub={`${summary.project.daysRemaining} days remaining`} />
        <MetricCard label="Amount paid" value={summary.metrics.amountPaid} sub={`of ${summary.metrics.totalBudget} total`} />
        <Suspense fallback={<MetricCard label="Catalog SKUs" value={summary.metrics.catalogSkus.toString()} sub="Loading live camera status..." />}>
          <CatalogSkuCard skuCount={summary.metrics.catalogSkus} />
        </Suspense>
      </section>

      {/* MAIN CONTENT GRID */}
      <section className="grid gap-5 xl:grid-cols-[1fr_0.82fr]">
        <div className="space-y-5">
          {/* MILESTONES CARD */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between border-b border-[#f0f4f8] pb-3">
              <h2 className="text-sm font-semibold text-[#1a1a1a]">Construction milestones</h2>
              <span className="rounded-full bg-[#e1f5ee] px-3 py-1 text-xs font-medium text-[#0f6e56]">{summary.project.progressPercent}% complete</span>
            </div>
            <div className="space-y-3.5">
              {summary.milestones.map((milestone, index) => (
                <div key={milestone.title} className="flex items-start gap-4 border-b border-[#f0f4f8] pb-3.5 last:border-b-0 last:pb-0">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${milestone.status === "Done" ? "bg-[#e1f5ee] text-[#0f6e56]" : milestone.status === "Active" ? "bg-[#1d9e75] text-white animate-pulse" : "bg-[#f1f5f9] text-[#94a3b8]"}`}>
                    {milestone.status === "Done" ? <Check className="size-4" /> : milestone.status === "Active" ? <HardHat className="size-4" /> : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-[#1a1a1a]">{milestone.title}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{milestone.date}</div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${milestone.status === "Done" ? "bg-[#e1f5ee] text-[#0f6e56]" : milestone.status === "Active" ? "bg-[#eff6ff] text-[#1d4ed8]" : "bg-[#f1f5f9] text-[#475569]"}`}>
                    {milestone.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-2">
              <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                <span>Overall progress</span>
                <span className="font-semibold text-[#0f6e56]">{summary.project.progressPercent}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#e8edf2]">
                <div className="h-full rounded-full bg-primary" style={{ width: `${summary.project.progressPercent}%` }} />
              </div>
            </div>
          </div>

          {/* SITE REPORT CARD */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between border-b border-[#f0f4f8] pb-3">
              <h2 className="text-sm font-semibold text-[#1a1a1a]">Today's site report</h2>
              <span className="text-xs text-muted-foreground">26 Jun 2026</span>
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
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold text-[#1a1a1a]">Your project team</div>
            {summary.team.map((member) => (
              <div key={member.id} className="flex items-center gap-3 border-b border-[#f0f4f8] py-3 last:border-b-0 last:pb-0">
                <span className="grid size-10 place-items-center rounded-full bg-primary text-xs font-semibold text-white shrink-0">{member.initials}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-[#1a1a1a]">{member.name}</div>
                  <div className="text-xs text-muted-foreground">{member.role}</div>
                </div>
                <button 
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-medium text-[#4a5568] hover:bg-[#f7f8fa] transition-colors border-solid" 
                  type="button"
                >
                  <Phone className="size-3" />
                  Call
                </button>
              </div>
            ))}
          </div>

          {/* QUICK ACTIONS CARD */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold text-[#1a1a1a]">Quick actions</div>
            <div className="grid grid-cols-2 gap-2">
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
                    className="flex flex-col items-center justify-center p-3 rounded-lg border border-border hover:border-[#5dcaa5] hover:bg-[#f0faf6] text-center text-[#4a5568] hover:text-[#0f6e56] transition-all"
                  >
                    <ActIcon className="size-5 mb-1.5" />
                    <span className="text-[11px] font-medium leading-tight">{act.label}</span>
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

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-bold text-[#1a1a1a]">{value}</p>
      <p className="mt-2 text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

async function CatalogSkuCard({ skuCount }: { skuCount: number }) {
  const telemetry = await getLiveTelemetry();

  return <MetricCard label="Catalog SKUs" value={skuCount.toString()} sub={`${telemetry.activeCameras} live cameras active`} />;
}

async function WorkersReportRow() {
  const telemetry = await getLiveTelemetry();

  return <ReportRow icon={Users} label="Workers on site today" value={`${telemetry.laborPresent} workers`} />;
}

function ReportRow({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-[#f0f4f8] py-3 text-sm last:border-b-0">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e1f5ee] text-[#0f6e56]">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1 text-[#4a5568]">{label}</span>
      <strong className="text-right text-sm text-[#1a1a1a]">{value}</strong>
    </div>
  );
}
