"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

interface Lead {
  id: number;
  name: string;
  email: string;
  company: string;
  solution: string;
  message: string;
  status: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  new: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  contacted: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  qualified: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  closed: "bg-green-500/15 text-green-400 border-green-500/30",
};

const statusOptions = ["new", "contacted", "qualified", "closed"];

export default function AdminDashboard() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<number | null>(null);

  const fetchLeads = useCallback(async () => {
    try {
      const res = await fetch("/api/leads");
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const data = await res.json();
      setLeads(data.leads || []);
    } catch {
      router.push("/admin");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
  }

  async function updateStatus(id: number, status: string) {
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
  }

  const filtered =
    filter === "all" ? leads : leads.filter((l) => l.status === filter);

  const counts = {
    all: leads.length,
    new: leads.filter((l) => l.status === "new").length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    qualified: leads.filter((l) => l.status === "qualified").length,
    closed: leads.filter((l) => l.status === "closed").length,
  };

  if (loading) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Lead <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="mt-1 text-sm text-muted">
            {leads.length} total lead{leads.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-lg border border-border bg-surface/60 px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-red-500/30 hover:text-red-400"
        >
          Logout
        </button>
      </div>

      {/* Stats row */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {(["all", ...statusOptions] as const).map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`glass-card rounded-xl p-4 text-left transition-all ${
              filter === key ? "border-accent/40 ring-1 ring-accent/20" : ""
            }`}
          >
            <p className="text-2xl font-bold">
              {counts[key as keyof typeof counts]}
            </p>
            <p className="mt-1 text-xs font-medium capitalize text-muted">
              {key}
            </p>
          </button>
        ))}
      </div>

      {/* Leads table */}
      {filtered.length === 0 ? (
        <div className="glass-card flex min-h-[300px] items-center justify-center rounded-2xl">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <svg className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
            </div>
            <p className="text-sm text-muted">No leads found</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="glass-card overflow-hidden rounded-xl transition-all hover:border-accent/20"
            >
              {/* Row header */}
              <button
                onClick={() =>
                  setExpanded(expanded === lead.id ? null : lead.id)
                }
                className="flex w-full items-center gap-4 p-5 text-left"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
                  {lead.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <p className="truncate font-semibold">{lead.name}</p>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        statusColors[lead.status] || statusColors.new
                      }`}
                    >
                      {lead.status}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-muted">
                    {lead.email}
                    {lead.company && ` · ${lead.company}`}
                    {" · "}
                    {lead.solution}
                  </p>
                </div>
                <p className="hidden shrink-0 text-xs text-muted sm:block">
                  {new Date(lead.created_at + "Z").toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
                <svg
                  className={`h-4 w-4 shrink-0 text-muted transition-transform ${
                    expanded === lead.id ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {/* Expanded detail */}
              {expanded === lead.id && (
                <div className="border-t border-border px-5 py-5">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">
                        Message
                      </h4>
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                        {lead.message}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">
                          Contact
                        </h4>
                        <p className="text-sm">{lead.email}</p>
                        {lead.company && (
                          <p className="text-sm text-muted">{lead.company}</p>
                        )}
                      </div>
                      <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                          Update Status
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {statusOptions.map((s) => (
                            <button
                              key={s}
                              onClick={() => updateStatus(lead.id, s)}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-all ${
                                lead.status === s
                                  ? statusColors[s]
                                  : "border-border text-muted hover:border-accent/30 hover:text-foreground"
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
