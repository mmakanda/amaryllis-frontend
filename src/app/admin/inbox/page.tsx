import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { backendUrl } from "@/lib/backend";
export const dynamic = "force-dynamic";
export const metadata = { title: "Enquiries & Waitlists", robots: { index:false, follow:false } };
type Contact = {id:number;name:string;email:string;subject:string;message:string;created_at:string};
type Registration = {id:number;product:string;segment:string;email:string;created_at:string};

export default async function Inbox() {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "admin") redirect("/admin/login");
  async function load(path:string) {
    const res=await fetch(backendUrl(path), {headers:{Authorization:`Bearer ${session!.accessToken}`},cache:"no-store",signal:AbortSignal.timeout(10000)});
    if (!res.ok) throw new Error("Request failed");
    return res.json();
  }
  const [contactResult, waitlistResult] = await Promise.allSettled([load("admin/submissions"), load("admin/waitlist")]);
  const contacts = contactResult.status === "fulfilled" ? contactResult.value as Contact[] : null;
  const registrations = waitlistResult.status === "fulfilled" ? waitlistResult.value as Registration[] : null;
  return <main className="mx-auto max-w-6xl p-6 space-y-8">
    <Link href="/admin/dashboard" className="text-purple-300 hover:underline">← Dashboard</Link>
    <h1 className="text-3xl font-bold">Enquiries and waitlists</h1>
    <p className="text-white/60">Latest 100 records per category. Private — authorised administrators only.</p>
    <section><h2 className="text-xl font-semibold mb-4">Contact enquiries</h2>
      {contacts===null ? <p role="alert">Unable to load enquiries.</p> : (contacts as Contact[]).length===0?<p>No enquiries.</p>:
      <div className="space-y-3">{(contacts as Contact[]).map(c=><article key={c.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
        <h3 className="font-bold">{c.subject}</h3><p className="text-sm text-white/70">{c.name} · {c.email} · {new Date(c.created_at).toLocaleString("en-GB", { timeZone: "Africa/Harare", hour12: false })}</p>
        <p className="whitespace-pre-wrap break-words mt-2">{c.message}</p>
      </article>)}</div>}
    </section>
    <section><h2 className="text-xl font-semibold mb-4">Waitlist registrations</h2>
      {registrations===null?<p role="alert">Unable to load registrations.</p>:(registrations as Registration[]).length===0?<p>No registrations.</p>:
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{["Product","Segment","Email","Date"].map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead>
      <tbody>{(registrations as Registration[]).map(r=><tr key={r.id} className="border-t border-white/10"><td className="p-2">{r.product}</td><td className="p-2">{r.segment}</td><td className="p-2">{r.email}</td><td className="p-2">{new Date(r.created_at).toLocaleString("en-GB", { timeZone: "Africa/Harare", hour12: false })}</td></tr>)}</tbody></table></div>}
    </section>
  </main>;
}
