import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  Lock,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Strict Tenant Isolation",
    description:
      "Every school runs in an isolated workspace with JWT-bound schoolId scoping so one campus can never access another school's records.",
  },
  {
    icon: GraduationCap,
    title: "Student Information System",
    description:
      "Track admissions, class sections, guardian contacts, and enrollment history inside a fast, searchable student directory.",
  },
  {
    icon: Users,
    title: "Teachers & Role Access",
    description:
      "Onboard faculty accounts, assign subjects and classes, and enforce granular permissions across SuperAdmin, Admin, and Teacher roles.",
  },
  {
    icon: CalendarCheck,
    title: "One-Click Attendance",
    description:
      "Mark daily class attendance in bulk with present, absent, late, and excused statuses backed by real-time trend analytics.",
  },
  {
    icon: CreditCard,
    title: "Fees & Automated Billing",
    description:
      "Generate tuition and transport invoices, record partial or full payments, and flag overdue balances automatically.",
  },
  {
    icon: Award,
    title: "Exams & Gradebooks",
    description:
      "Enter subject marks across terms with automatic percentage and letter-grade calculation ready for parent reporting.",
  },
];

const trialHighlights = [
  "Full access to students, teachers, attendance, fees & results",
  "Dedicated isolated workspace with custom school branding",
  "No credit card required to start your 10-day free trial",
  "Subscription required after 10 days to continue using EduOS",
];

const attendanceBars = [
  { day: "Mon", present: 92 },
  { day: "Tue", present: 95 },
  { day: "Wed", present: 89 },
  { day: "Thu", present: 96 },
  { day: "Fri", present: 94 },
  { day: "Sat", present: 88 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white shadow-sm">
              E
            </div>
            <span className="text-lg font-bold tracking-tight text-[#0F172A]">
              EduOS
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition-colors hover:text-[#0F172A]">
              Features
            </a>
            <a href="#security" className="transition-colors hover:text-[#0F172A]">
              Security
            </a>
            <a href="#trial" className="transition-colors hover:text-[#0F172A]">
              Free Trial
            </a>
            <Link href="/dashboard" className="transition-colors hover:text-[#0F172A]">
              Dashboard
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
            >
              Register School
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
              <Building2 className="h-3.5 w-3.5" />
              Multi-Tenant School Management SaaS
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              One crisp operating system for{" "}
              <span className="text-[#4F46E5]">every modern school</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Register your school, launch an isolated branded workspace in under a
              minute, and manage students, teachers, daily attendance, tuition fees,
              and exam results from a single dashboard.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA] sm:w-auto"
              >
                Register School Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
              >
                Sign In to Workspace
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                10-day free trial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                JWT-enforced tenant isolation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                No credit card required
              </span>
            </div>
          </div>

          {/* SaaS Dashboard Preview */}
          <div className="mx-auto mt-14 max-w-5xl rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
              {/* Mock Browser Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-500">
                  <Lock className="h-3 w-3 text-emerald-600" />
                  greenwood.eduos.app/dashboard
                </div>
                <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 sm:inline">
                  Isolated Tenant
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Preview Sidebar */}
                <aside className="hidden border-r border-slate-200 bg-white p-4 md:col-span-3 md:block">
                  <div className="mb-5 flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#4F46E5] text-xs font-bold text-white">
                      G
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0F172A]">
                        Greenwood Academy
                      </p>
                      <p className="text-[10px] text-slate-500">2026–2027 Session</p>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs font-medium">
                    {[
                      { label: "Dashboard", icon: LayoutDashboard, active: true },
                      { label: "Students", icon: GraduationCap, active: false },
                      { label: "Teachers", icon: Users, active: false },
                      { label: "Attendance", icon: CalendarCheck, active: false },
                      { label: "Fees & Billing", icon: CreditCard, active: false },
                      { label: "Results", icon: Award, active: false },
                      { label: "Settings", icon: Settings, active: false },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${
                            item.active
                              ? "bg-indigo-50 text-[#4F46E5]"
                              : "text-slate-600"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </aside>

                {/* Preview Main Content */}
                <div className="space-y-4 p-4 sm:p-5 md:col-span-9">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">
                        School Overview
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Live metrics scoped to Greenwood Academy
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="rounded-md bg-[#4F46E5] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#4338CA]"
                    >
                      Open Live Dashboard
                    </Link>
                  </div>

                  {/* KPI Row */}
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                      { label: "Students", value: "1,248", delta: "+4.2%" },
                      { label: "Teachers", value: "74", delta: "+3 new" },
                      { label: "Attendance", value: "94.6%", delta: "Today" },
                      { label: "Fees Collected", value: "$84,900", delta: "91% paid" },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-lg border border-slate-200 bg-white p-3"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                          {kpi.label}
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#0F172A]">
                          {kpi.value}
                        </p>
                        <p className="mt-0.5 text-[10px] font-medium text-emerald-600">
                          {kpi.delta}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Mini Chart + Recent Activity */}
                  <div className="grid grid-cols-1 gap-3 lg:grid-cols-5">
                    <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-3">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#0F172A]">
                          Weekly Attendance Rate
                        </p>
                        <span className="text-[10px] font-medium text-slate-500">
                          All Classes
                        </span>
                      </div>
                      <div className="flex h-28 items-end justify-between gap-2 pt-2">
                        {attendanceBars.map((bar) => (
                          <div
                            key={bar.day}
                            className="flex flex-1 flex-col items-center gap-1.5"
                          >
                            <div className="flex h-20 w-full items-end rounded-md bg-slate-100 p-0.5">
                              <div
                                className="w-full rounded-sm bg-[#4F46E5]"
                                style={{ height: `${bar.present}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-medium text-slate-500">
                              {bar.day}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-2">
                      <p className="mb-3 text-xs font-semibold text-[#0F172A]">
                        Recent Invoices
                      </p>
                      <div className="space-y-2.5 text-[11px]">
                        {[
                          { name: "Amina Tariq", amt: "$450", status: "Paid" },
                          { name: "Liam Chen", amt: "$450", status: "Paid" },
                          { name: "Noah Patel", amt: "$320", status: "Pending" },
                        ].map((row) => (
                          <div
                            key={row.name}
                            className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                          >
                            <div>
                              <p className="font-medium text-[#0F172A]">{row.name}</p>
                              <p className="text-[10px] text-slate-500">Term 1 Tuition</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-[#0F172A]">{row.amt}</p>
                              <p
                                className={`text-[10px] font-medium ${
                                  row.status === "Paid"
                                    ? "text-emerald-600"
                                    : "text-amber-600"
                                }`}
                              >
                                {row.status}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
            Built for daily school operations
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Everything your campus needs, neatly organized
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Replace scattered spreadsheets with dedicated modules tailored for school
            administrators, teachers, and owners.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-[#0F172A]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Security Banner */}
      <section id="security" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Enterprise Multi-Tenancy
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A]">
              Zero cross-tenant data leakage by design
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every API request resolves `schoolId` exclusively from the verified JWT
              payload inside middleware—never from client parameters—keeping every
              school&apos;s students, attendance, fees, and exam records strictly isolated.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Launch Your Workspace
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 10-Day Free Trial Section */}
      <section
        id="trial"
        className="border-t border-slate-200 bg-white py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-[#F8FAFC] p-8 text-center sm:p-12">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
              <Building2 className="h-3.5 w-3.5" />
              10-Day Free Trial
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Try EduOS free for 10 days
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
              Start using every module with your own isolated school workspace
              free for 10 days. After your trial ends, a subscription is required
              to keep your school workspace active.
            </p>

            <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-2">
              {trialHighlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA] sm:w-auto"
              >
                Start 10-Day Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#4F46E5] text-xs font-bold text-white">
              E
            </div>
            <span className="font-semibold text-[#0F172A]">EduOS</span>
            <span>· © 2026 Multi-Tenant School Management SaaS</span>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <Link href="/login" className="hover:text-[#0F172A]">
              Sign In
            </Link>
            <Link href="/register" className="hover:text-[#0F172A]">
              Register School
            </Link>
            <Link href="/dashboard" className="hover:text-[#0F172A]">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
