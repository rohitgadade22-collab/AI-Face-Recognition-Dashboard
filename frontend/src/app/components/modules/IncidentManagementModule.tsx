import { useState } from "react";
import {
  Zap, Search, Eye, Clock, Camera, User, MessageSquare,
  Download, ChevronRight, X, FileText, CheckCircle, AlertTriangle, Plus
} from "lucide-react";

const INCIDENTS = [
  { id: "INC-2851", title: "Unauthorized Vault Access Attempt", severity: "critical", status: "investigating", camera: "CAM-03 — Vault Corridor", person: "Thomas Weber (Suspended)", time: "2026-06-06 13:55:11", assignedTo: "James O'Brien", screenshots: 4, comments: 3, evidence: true, timeline: [
    { time: "13:55:11", event: "Alert triggered — Unauthorized access attempt detected", type: "alert" },
    { time: "13:55:45", event: "Operator James O'Brien acknowledged alert", type: "action" },
    { time: "13:58:02", event: "Identity confirmed: Thomas Weber (suspended employee)", type: "info" },
    { time: "14:01:15", event: "Physical security dispatched to Vault Corridor", type: "action" },
    { time: "14:08:30", event: "Individual escorted from premises by security", type: "resolved" },
  ]},
  { id: "INC-2850", title: "Unknown Person Loitering at ATM Zone B", severity: "high", status: "open", camera: "CAM-08 — ATM Zone B", person: "Unknown — Not in database", time: "2026-06-06 14:28:14", assignedTo: "Unassigned", screenshots: 6, comments: 0, evidence: true, timeline: [
    { time: "14:28:14", event: "Unknown person detected via face recognition", type: "alert" },
    { time: "14:28:14", event: "Incident created automatically from Alert ALT-001", type: "info" },
  ]},
  { id: "INC-2849", title: "Camera CAM-07 Extended Offline", severity: "medium", status: "investigating", camera: "CAM-07 — Branch A Entry", person: "N/A", time: "2026-06-06 14:18:42", assignedTo: "James O'Brien", screenshots: 0, comments: 2, evidence: false, timeline: [
    { time: "14:18:42", event: "CAM-07 lost network connectivity", type: "alert" },
    { time: "14:19:30", event: "Auto-restart attempted — failed", type: "action" },
    { time: "14:22:10", event: "Physical inspection team dispatched", type: "action" },
  ]},
  { id: "INC-2847", title: "Blacklisted Person at Main Entrance", severity: "critical", status: "resolved", camera: "CAM-01 — Main Entrance", person: "Blacklisted Identity (Redacted)", time: "2026-06-06 11:20:33", assignedTo: "Admin Chen", screenshots: 8, comments: 5, evidence: true, timeline: [
    { time: "11:20:33", event: "Blacklisted individual detected at main entrance", type: "alert" },
    { time: "11:20:45", event: "Security alerted — access denied automatically", type: "action" },
    { time: "11:22:00", event: "Security team converged on entrance", type: "action" },
    { time: "11:24:30", event: "Individual departed without incident", type: "resolved" },
    { time: "11:30:00", event: "Law enforcement notified per protocol", type: "action" },
    { time: "12:45:00", event: "Incident closed — report filed", type: "resolved" },
  ]},
];

const SEV_CONFIG: Record<string, { bg: string; color: string }> = {
  critical: { bg: "rgba(220,38,38,0.1)", color: "#ef4444" },
  high: { bg: "rgba(234,88,12,0.1)", color: "#ea580c" },
  medium: { bg: "rgba(217,119,6,0.1)", color: "#d97706" },
  low: { bg: "rgba(37,99,235,0.1)", color: "#3b82f6" },
};

const STATUS_CONFIG: Record<string, { bg: string; color: string }> = {
  open: { bg: "rgba(239,68,68,0.1)", color: "#ef4444" },
  investigating: { bg: "rgba(14,165,233,0.1)", color: "#0ea5e9" },
  resolved: { bg: "rgba(16,185,129,0.1)", color: "#10b981" },
};

const TL_COLORS: Record<string, string> = {
  alert: "#ef4444",
  action: "#1d7ee8",
  info: "#94a3b8",
  resolved: "#10b981",
};

export function IncidentManagementModule() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof INCIDENTS[0] | null>(INCIDENTS[0]);
  const [comment, setComment] = useState("");

  const filtered = INCIDENTS.filter((i) => !search || i.title.toLowerCase().includes(search.toLowerCase()) || i.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left panel — incident list */}
      <div className="w-80 flex-shrink-0 flex flex-col overflow-hidden" style={{ borderRight: "1px solid var(--border)" }}>
        <div className="p-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>Incidents</h1>
            <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg" style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", color: "white", fontSize: "11px", cursor: "pointer" }}>
              <Plus className="w-3 h-3" /> New
            </button>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)" }}>
            <Search className="w-3.5 h-3.5" style={{ color: "#475569" }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search incidents..." className="bg-transparent outline-none flex-1" style={{ color: "#e2e8f0", fontSize: "12px" }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          {filtered.map((inc) => {
            const sCfg = SEV_CONFIG[inc.severity];
            const stCfg = STATUS_CONFIG[inc.status];
            const isSelected = selected?.id === inc.id;
            return (
              <div
                key={inc.id}
                className="p-3 cursor-pointer transition-all"
                style={{
                  borderBottom: "1px solid rgba(30,58,138,0.1)",
                  background: isSelected ? "rgba(29,126,232,0.08)" : "transparent",
                  borderLeft: `3px solid ${isSelected ? "#1d7ee8" : "transparent"}`,
                }}
                onClick={() => setSelected(inc)}
                onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: 500, lineHeight: 1.3 }}>{inc.title}</span>
                  <span className="px-1.5 py-0.5 rounded flex-shrink-0" style={{ background: sCfg.bg, color: sCfg.color, fontSize: "9px", textTransform: "capitalize" }}>{inc.severity}</span>
                </div>
                <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", marginBottom: "6px" }}>{inc.id}</div>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full capitalize" style={{ background: stCfg.bg, color: stCfg.color, fontSize: "10px" }}>{inc.status}</span>
                  <span style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{inc.time.split(" ")[1]}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right panel — incident detail */}
      {selected ? (
        <div className="flex-1 overflow-y-auto p-5" style={{ scrollbarWidth: "thin" }}>
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ color: "#475569", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>{selected.id}</span>
                <span className="px-2 py-0.5 rounded-full capitalize" style={{ background: SEV_CONFIG[selected.severity].bg, color: SEV_CONFIG[selected.severity].color, fontSize: "10px" }}>{selected.severity}</span>
                <span className="px-2 py-0.5 rounded-full capitalize" style={{ background: STATUS_CONFIG[selected.status].bg, color: STATUS_CONFIG[selected.status].color, fontSize: "10px" }}>{selected.status}</span>
              </div>
              <h2 className="text-white" style={{ fontSize: "18px", fontWeight: 600 }}>{selected.title}</h2>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>
                <Download className="w-3.5 h-3.5" /> Export
              </button>
            </div>
          </div>

          {/* Evidence screenshots */}
          {selected.evidence && (
            <div className="mb-5">
              <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", marginBottom: "10px" }}>
                CAPTURED EVIDENCE ({selected.screenshots} screenshots)
              </div>
              <div className="flex gap-2 flex-wrap">
                {Array.from({ length: Math.min(selected.screenshots, 4) }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-lg flex items-center justify-center relative group cursor-pointer overflow-hidden"
                    style={{ width: "100px", height: "70px", background: "#050810", border: "1px solid rgba(29,126,232,0.2)" }}
                  >
                    <Camera className="w-5 h-5" style={{ color: "#1e3a5f" }} />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center" style={{ background: "rgba(0,0,0,0.6)" }}>
                      <Eye className="w-4 h-4" style={{ color: "white" }} />
                    </div>
                    <div className="absolute bottom-1 left-1" style={{ color: "#334155", fontSize: "8px", fontFamily: "'JetBrains Mono', monospace" }}>SS-{String(i + 1).padStart(2, "0")}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Info */}
            <div>
              <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", marginBottom: "10px" }}>INCIDENT DETAILS</div>
              <div className="space-y-2">
                {[
                  { label: "Camera", value: selected.camera, icon: Camera },
                  { label: "Person Involved", value: selected.person, icon: User },
                  { label: "Date/Time", value: selected.time, icon: Clock },
                  { label: "Assigned To", value: selected.assignedTo, icon: User },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ background: "var(--muted)" }}>
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#475569" }} />
                      <div>
                        <div style={{ color: "#475569", fontSize: "10px" }}>{item.label}</div>
                        <div style={{ color: "#94a3b8", fontSize: "12px", fontFamily: item.label === "Date/Time" ? "'JetBrains Mono', monospace" : "inherit" }}>{item.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", marginBottom: "10px" }}>
                EVENT TIMELINE
              </div>
              <div className="relative pl-4" style={{ borderLeft: "1px solid rgba(30,58,138,0.3)" }}>
                {selected.timeline.map((event, i) => (
                  <div key={i} className="mb-4 relative">
                    <div
                      className="absolute -left-5 w-2.5 h-2.5 rounded-full border-2"
                      style={{
                        background: TL_COLORS[event.type],
                        borderColor: "var(--background)",
                        boxShadow: `0 0 4px ${TL_COLORS[event.type]}`,
                      }}
                    />
                    <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", marginBottom: "2px" }}>
                      {event.time}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: "12px" }}>{event.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Comments */}
          <div className="mt-5">
            <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", marginBottom: "10px" }}>
              OPERATOR COMMENTS ({selected.comments})
            </div>
            <div className="flex gap-2">
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment or update..."
                className="flex-1 px-3 py-2 rounded-lg outline-none"
                style={{ background: "var(--muted)", color: "#e2e8f0", fontSize: "12px", border: "1px solid var(--border)" }}
              />
              <button
                className="px-3 py-2 rounded-lg"
                style={{ background: "rgba(29,126,232,0.2)", color: "#60a5fa", fontSize: "12px", cursor: "pointer" }}
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Zap className="w-10 h-10 mx-auto mb-3" style={{ color: "#1e3a5f" }} />
            <p style={{ color: "#475569", fontSize: "13px" }}>Select an incident to view details</p>
          </div>
        </div>
      )}
    </div>
  );
}
