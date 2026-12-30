"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Event = {service:string; action:string; outcome:string; request_id:string|null; actor_id:string|null; resource_id:string|null; status_code:number|null; latency_ms:number|null; at:string};
type Data = {events:Event[]; probes:Event[]; notifications:Record<string,number>;freshness_seconds?:Record<string,number>;paused_services?:string[];ops_mode?:"economy"|"full"};
const expected = ["website","backend_readiness","operations_worker","amara_functional","contact_validation","waitlist_validation","lexizw_reachability","mudhumeni_reachability","autoboq_reachability","researchmind_waitlist_page","inzwi_waitlist_page"];

const serviceLabels: Record<string, string> = {
  website: "Website Availability",
  backend_readiness: "Backend Readiness",
  operations_worker: "Operations Worker",
  amara_functional: "Amara — AI Functional Check",
  contact_validation: "Contact Form Validation",
  waitlist_validation: "Waitlist Form Validation",
  lexizw_reachability: "LexiZW — Availability",
  mudhumeni_reachability: "Mudhumeni — Availability",
  autoboq_reachability: "AutoBOQ — Login Availability",
  researchmind_waitlist_page: "ResearchMind — Waitlist Page",
  inzwi_waitlist_page: "Inzwi — Waitlist Page",
  qa_alert_test: "QA — Alert Verification",
};

export default function OperationsPanel() {
  const [data,setData] = useState<Data|null>(null);
  const [error,setError] = useState("");
  const [updated,setUpdated] = useState(0);
  const [loading,setLoading] = useState(false);
  const [dispatching,setDispatching] = useState(false);
  const [notice,setNotice] = useState("");
  const refreshing = useRef(false);

  const refresh = useCallback(async () => {
    if (refreshing.current) return;
    refreshing.current = true;
    setLoading(true);

    try {
      const result = await fetch("/api/admin/operations", {
        cache: "no-store",
        signal: AbortSignal.timeout(35_000)
      });

      if (!result.ok) throw new Error("Telemetry unavailable");

      const json = await result.json() as Data;
      setData(json);
      setError("");
      setUpdated(Date.now());
    } catch {
      setError("Telemetry unavailable — displayed values may be stale.");
    } finally {
      refreshing.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void refresh();
    }, 0);

    return () => clearTimeout(timer);
  }, [refresh]);

  useEffect(() => {
    if (data?.ops_mode !== "full") return;
    const timer = setInterval(() => void refresh(), 15000);
    return () => clearInterval(timer);
  }, [data?.ops_mode, refresh]);

  const economy = data?.ops_mode === "economy";

  async function processNotification() {
    if (dispatching) return;
    setDispatching(true);
    setNotice("");

    try {
      const result = await fetch("/api/admin/operations", {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(40_000)
      });

      if (!result.ok) throw new Error("Processing unavailable");

      const response = await result.json();

      setNotice(response.attempted > 0
        ? "One notification attempted. Review its recorded outcome."
        : "No eligible notification job processed.");

      await refresh();
    } catch {
      setNotice("Processing could not be confirmed. Refresh before retrying.");
    } finally {
      setDispatching(false);
    }
  }

  const services = [...new Set([...expected,...(data?.probes.map(p=>p.service)||[])])];
  return <div className="space-y-8 mt-8">
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
      <div>
        <p className="font-semibold">
          {economy ? "Economy mode" : data?.ops_mode === "full" ? "Full monitoring mode" : "Operating mode unavailable"}
        </p>
        <p className="mt-1 text-sm text-white/65">
          {economy
            ? "Continuous checks are disabled. Refresh to view recorded activity."
            : data?.ops_mode === "full"
              ? "Automatic monitoring and notification processing."
              : "Refresh to retrieve the current operating mode."}
        </p>
      </div>
      <button
        type="button"
        disabled={loading || dispatching}
        onClick={() => void refresh()}
        className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 disabled:opacity-50"
      >
        {loading ? "Refreshing..." : "Refresh"}
      </button>
    </div>
    <p role="status" className="text-sm text-white/65">{error || (updated ? `Updated ${new Date(updated).toLocaleString("en-GB", { timeZone: "Africa/Harare", hour12: false })}` : "Loading telemetry…")}</p>
    <section><h2 className="text-xl font-semibold mb-3">Service checks</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map(service=>{
        const p=data?.probes.find(x=>x.service===service);
        const paused = !error &&
          data?.paused_services?.includes(service) === true;

        const staleAfter = (
          data?.freshness_seconds?.[service] ??
          (service === "amara_functional"
            ? 4500
            : service.endsWith("_reachability")
              ? data?.freshness_seconds?.external ?? 900
              : data?.freshness_seconds?.standard ?? 180)
        ) * 1000;

        const stale=!p || !!error || !updated || !Number.isFinite(Date.parse(p.at)) || updated-Date.parse(p.at)>staleAfter;
        const slow = !stale
          && service.endsWith("_reachability")
          && p?.outcome === "success"
          && (p.latency_ms ?? 0) >= 10000;

        const label=paused?"Monitoring paused":economy && !error
          ? service === "operations_worker"
            ? "Continuous worker disabled"
            : "Not continuously monitored"
          : service==="operations_worker"
          ? stale
            ? "Heartbeat overdue"
            : p.outcome==="success"
              ? "Heartbeat received"
              : "Worker cycle failed"
          : stale?"Unknown / stale":p.outcome==="success"?(slow?"Check passed — slow":"Check passed"):p.outcome==="rate_limited"?"Rate limited":"Check failed";
        return <article key={service} className="rounded-xl border border-white/10 bg-white/5 p-4">
          <h3 className="font-semibold break-words">{serviceLabels[service] ?? service.replaceAll("_"," ")}</h3>
          <p className={(paused || economy || stale || slow || p?.outcome==="rate_limited")?"text-amber-300":p?.outcome==="success"?"text-green-300":"text-red-300"}>{label}</p>
          <p className="text-sm text-white/60">{paused ? "Monitoring paused by operator." : economy && !p ? "No continuous checks scheduled." : p? `${new Date(p.at).toLocaleString("en-GB", { timeZone: "Africa/Harare", hour12: false })}${p.latency_ms == null ? "" : ` · ${p.latency_ms} ms`}`:"No data yet"}</p>
        </article>;
      })}
    </div><p className="text-sm mt-3 text-white/60">Reachability checks are not authenticated product assurance. Freshness thresholds depend on the monitoring schedule for each service.</p></section>
    <section><h2 className="text-xl font-semibold mb-3">Notification jobs</h2>
      {economy && <div className="mb-4 space-y-2">
        <button
          type="button"
          disabled={dispatching || loading}
          onClick={() => void processNotification()}
          className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 disabled:opacity-50"
        >
          {dispatching ? "Processing..." : "Process next due notification"}
        </button>
        <p className="text-sm text-white/60">
          Pending jobs become eligible according to their retry schedule.
        </p>
        {notice && <p role="status" className="text-sm text-white/80">{notice}</p>}
      </div>}
      <div className="flex flex-wrap gap-4">{["pending","sent","failed"].map(s=><div key={s} className="rounded-xl bg-white/5 p-4 min-w-28"><p className="text-white/60 capitalize">{s}</p><p className="text-2xl font-bold">{data?.notifications[s] ?? (data?0:"—")}</p></div>)}</div>
    </section>
    <section><h2 className="text-xl font-semibold mb-3">Recent activity and audit metadata</h2>
      <div className="overflow-x-auto rounded-xl border border-white/10"><table className="w-full text-left text-sm">
        <thead className="bg-white/10"><tr>{["Time","Service","Action","Outcome","Status","Request ID","Actor / resource"].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead>
        <tbody>{data?.events.map((e,i)=><tr key={i} className="border-t border-white/10"><td className="p-3 whitespace-nowrap">{new Date(e.at).toLocaleString("en-GB", { timeZone: "Africa/Harare", hour12: false })}</td><td className="p-3">{e.service}</td><td className="p-3">{e.action}</td><td className={`p-3 ${e.outcome==="failed"?"text-red-300":e.outcome==="success"?"text-green-300":"text-amber-300"}`}>{e.outcome}</td><td className="p-3">{e.status_code??"—"}</td><td className="p-3 text-xs">{e.request_id??"—"}</td><td className="p-3 text-xs">{e.actor_id??"—"} / {e.resource_id??"—"}</td></tr>)}</tbody>
      </table>{!data?.events.length && <p className="p-4 text-white/60">No events available.</p>}</div>
    </section>
  </div>;
}
