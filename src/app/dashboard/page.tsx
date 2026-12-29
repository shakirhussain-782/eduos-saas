"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  attendanceRate: number;
  fees: {
    totalCollected: number;
    outstanding: number;
    pendingCount: number;
  };
}

interface StoredUser {
  name: string;
  email: string;
  role: string;
}

interface StoredSchool {
  name: string;
  academicYear?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [school, setSchool] = useState<StoredSchool | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const token = localStorage.getItem("eduos_token");
      if (!token) return;

      try {
        const savedUser = localStorage.getItem("eduos_user");
        const savedSchool = localStorage.getItem("eduos_school");
        const parsedUser = savedUser ? (JSON.parse(savedUser) as StoredUser) : null;
        const parsedSchool = savedSchool
          ? (JSON.parse(savedSchool) as StoredSchool)
          : null;

        const res = await fetch(`${API_URL}/schools/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.ok ? await res.json() : null;

        if (!active) return;
        setUser(parsedUser);
        setSchool(parsedSchool);
        setAuthenticated(true);
        if (data?.stats) setStats(data.stats);
      } catch {
        if (!active) return;
        const savedUser = localStorage.getItem("eduos_user");
        const savedSchool = localStorage.getItem("eduos_school");
        if (savedUser) setUser(JSON.parse(savedUser) as StoredUser);
        if (savedSchool) setSchool(JSON.parse(savedSchool) as StoredSchool);
        setAuthenticated(true);
      }
    }

    void loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("eduos_token");
    localStorage.removeItem("eduos_user");
    localStorage.removeItem("eduos_school");
    setUser(null);
    setSchool(null);
    setStats(null);
    setAuthenticated(false);
  };

  const kpis = [
    {
      label: "Active Students",
      value: stats ? String(stats.totalStudents) : "1,248",
      sub: stats ? `Across ${stats.totalClasses} classes` : "Demo preview",
      icon: GraduationCap,
      color: "bg-indigo-50 text-[#4F46E5]",
    },
    {
      label: "Teachers",
      value: stats ? String(stats.totalTeachers) : "74",
      sub: "Active faculty",
      icon: Users,
      color: "bg-teal-50 text-teal-600",
    },
    {
      label: "Today's Attendance",
      value: stats ? `${stats.attendanceRate}%` : "94.6%",
      sub: "Across all sections",
      icon: CalendarCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Fees Collected",
      value: stats
        ? `$${stats.fees.totalCollected.toLocaleString()}`
        : "$84,900",
      sub: stats
        ? `$${stats.fees.outstanding.toLocaleString()} outstanding`
        : "91% collected",
      icon: CreditCard,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const modules = [
    {
      title: "Students",
      description: "Admissions, class placement, and guardian contacts.",
      icon: GraduationCap,
    },
    {
      title: "Teachers",
      description: "Faculty onboarding, subjects, and role access.",
      icon: Users,
    },
    {
      title: "Attendance",
      description: "Daily bulk attendance marking and trend reports.",
      icon: CalendarCheck,
    },
    {
      title: "Fees & Billing",
      description: "Invoices, partial payments, and overdue alerts.",
      icon: CreditCard,
    },
    {
      title: "Exams & Results",
      description: "Marks entry with auto-calculated grades.",
      icon: Award,
    },
    {
      title: "School Settings",
      description: "Branding colors, classes, and academic year setup.",
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Topbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white">
                E
              </div>
              <span className="font-bold tracking-tight">EduOS</span>
            </Link>
            <span className="text-slate-300">/</span>
            <span className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <LayoutDashboard className="h-4 w-4" />
              {school?.name || "Dashboard"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {authenticated ? (
              <>
                <span className="hidden text-xs font-medium text-slate-600 sm:inline">
                  {user?.name} ({user?.role})
                </span>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-[#4F46E5] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#4338CA]"
                >
                  Register School
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {!authenticated && (
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">
                Viewing Dashboard Preview
              </p>
              <p className="text-xs text-slate-600">
                Sign in or register your school to load live tenant-isolated data
                from the EduOS API.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]"
            >
              Create Workspace
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            {school?.name ? `${school.name} Overview` : "School Dashboard"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Academic Year {school?.academicYear || "2026-2027"} · Multi-tenant
            workspace metrics
          </p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="flex items-start justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {kpi.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-[#0F172A]">
                    {kpi.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{kpi.sub}</p>
                </div>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${kpi.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modules Grid */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-[#0F172A]">
            Workspace Modules
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-[#0F172A]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {mod.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
