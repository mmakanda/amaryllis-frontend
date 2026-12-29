import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import OperationsPanel from "./panel";

export const dynamic = "force-dynamic";
export const metadata = { title: "Operations Centre", robots: { index: false, follow: false } };

export default async function OperationsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "admin") redirect("/admin/login");
  return <main className="mx-auto max-w-6xl px-5 py-12">
    <Link href="/admin/dashboard" className="text-purple-300 hover:underline">← Dashboard</Link>
    <h1 className="text-3xl font-bold mt-4">Operations Centre</h1>
    <p className="text-white/65 mt-2">Service monitoring, recorded outcomes and notification delivery.</p>
    <OperationsPanel />
  </main>;
}
