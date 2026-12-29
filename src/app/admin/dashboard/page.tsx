import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Activity, Mail } from "lucide-react";
import Link from "next/link";
import Logout from "./logout";

export const metadata = { title: "Admin Dashboard", robots: { index: false, follow: false } };

const ADMIN_SECTIONS = [
  { icon: Mail, label: "Enquiries & Waitlists", desc: "Review received customer enquiries and registrations", href: "/admin/inbox", color: "text-blue-300 bg-blue-900/30" },
  { icon: Activity, label: "Operations Centre", desc: "Live checks, failures, notifications and audit activity", href: "/admin/operations", color: "text-purple-300 bg-purple-900/30" },
];

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "admin") redirect("/admin/login");

  return (
    <div className="min-h-screen bg-midnight-950">
      {/* Header */}
      <header className="bg-midnight-900 border-b border-border sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-white">Admin Dashboard</h1>
            <p className="text-xs text-white/60">Amaryllis Success</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-white/60">{session.user?.email}</span>
            <Link href="/" className="text-sm text-brand-purple hover:underline">← View Site</Link>
            <Logout />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-white">
            Welcome back, {session.user?.name?.split(" ")[0]} 👋
          </h2>
          <p className="text-white/60 mt-1">Manage your website content and client data below.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADMIN_SECTIONS.map((s) => (
            <Link key={s.href} href={s.href}
              className="rounded-2xl border border-border bg-midnight-900 p-6 shadow-card hover:shadow-glow hover:-translate-y-0.5 transition-all group">
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4 ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-brand-purple transition-colors mb-1">
                {s.label}
              </h3>
              <p className="text-sm text-white/60">{s.desc}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
