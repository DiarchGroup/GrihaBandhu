import {
  Mail,
  Phone,
  MapPin,
  Building2,
  CalendarDays,
  Pencil,
  ShieldCheck,
  CreditCard,
  Bell,
  Lock,
} from "lucide-react";

const user = {
  name: "Ranjan Ojha",
  role: "Home Owner",
  email: "ranjan.ojha@example.com",
  phone: "+91 98765 43210",
  location: "Bengaluru, Karnataka",
  memberSince: "Jan 2026",
  project: "Villa 24 — Whitefield",
};

const stats = [
  { label: "Active project", value: "1" },
  { label: "Overall progress", value: "68%" },
  { label: "Documents", value: "24" },
  { label: "Payments made", value: "8" },
];

const settings = [
  {
    icon: ShieldCheck,
    title: "Account & security",
    desc: "Password, two-factor authentication, and login activity.",
  },
  {
    icon: CreditCard,
    title: "Payment methods",
    desc: "Manage saved cards and billing details.",
  },
  {
    icon: Bell,
    title: "Notifications",
    desc: "Choose how you hear about site updates and milestones.",
  },
  {
    icon: Lock,
    title: "Privacy",
    desc: "Control who can see your project information.",
  },
];

export default function ProfilePage() {
  const initial = user.name.trim().charAt(0).toUpperCase();

  return (
    <div className="mt-20 min-h-screen bg-[#f7f9fb] px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full space-y-6">
        {/* HEADER CARD */}
        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <div className="h-28 bg-linear-to-br from-[#0f6e56] to-[#12876a]" />
          <div className="px-5 pb-6 sm:px-8">
            <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
                <span className="grid size-24 shrink-0 place-items-center rounded-full border-4 border-white bg-linear-to-br from-[#0f6e56] to-[#12876a] text-3xl font-semibold text-white shadow-sm">
                  {initial}
                </span>
                <div className="pb-1">
                  <h1 className="text-2xl font-bold text-[#1a1a1a]">
                    {user.name}
                  </h1>
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#e1f5ee] px-3 py-1 text-xs font-medium text-[#0f6e56]">
                    {user.role}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-[#1d9e75] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0f6e56]"
              >
                <Pencil className="size-4" />
                Edit profile
              </button>
            </div>
          </div>
        </div>

        {/* STAT ROW */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
            >
              <p className="text-xs font-medium text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-[#1a1a1a]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          {/* CONTACT / DETAILS */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold text-[#1a1a1a]">
              Personal information
            </h2>
            <div className="space-y-1">
              <DetailRow icon={Mail} label="Email" value={user.email} />
              <DetailRow icon={Phone} label="Phone" value={user.phone} />
              <DetailRow icon={MapPin} label="Location" value={user.location} />
              <DetailRow
                icon={Building2}
                label="Project"
                value={user.project}
              />
              <DetailRow
                icon={CalendarDays}
                label="Member since"
                value={user.memberSince}
              />
            </div>
          </div>

          {/* SETTINGS */}
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 border-b border-[#f0f4f8] pb-3 text-sm font-semibold text-[#1a1a1a]">
              Settings
            </h2>
            <div className="space-y-2">
              {settings.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    className="flex w-full items-start gap-3 rounded-xl border border-transparent p-3 text-left transition-colors hover:border-[#5dcaa5] hover:bg-[#f0faf6]"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e1f5ee] text-[#0f6e56]">
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-[#1a1a1a]">
                        {item.title}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {item.desc}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-[#f0f4f8] py-3 text-sm last:border-b-0">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e1f5ee] text-[#0f6e56]">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1 text-muted-foreground">{label}</span>
      <strong className="text-right text-sm font-medium text-[#1a1a1a]">
        {value}
      </strong>
    </div>
  );
}
