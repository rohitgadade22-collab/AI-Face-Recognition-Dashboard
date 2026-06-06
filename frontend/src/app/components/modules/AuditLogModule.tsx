import { useState } from "react";
import {
  Search, Filter, Download, Clock, User, Camera,
  ScanFace, Shield, Settings, AlertTriangle, X, ChevronLeft, ChevronRight
} from "lucide-react";

const AUDIT_LOGS = [
  { id: "AUD-8801", time: "2026-06-06 14:32:07", user: "Admin Chen", action: "ALERT_ACKNOWLEDGED", category: "alert", detail: "Alert ALT-002 acknowledged — CAM-07 offline", ip: "10.0.1.45", severity: "medium" },
  { id: "AUD-8800", time: "2026-06-06 14:28:14", user: "System", action: "FACE_DETECTION_ALERT", category: "detection", detail: "Unknown person detected at ATM Zone B — Alert ALT-001 auto-created", ip: "system", severity: "critical" },
  { id: "AUD-8799", time: "2026-06-06 14:15:30", user: "Maya Patel", action: "CAMERA_CONFIG_UPDATE", category: "camera", detail: "CAM-05 motion sensitivity updated from 60% to 65%", ip: "10.0.1.52", severity: "low" },
  { id: "AUD-8798", time: "2026-06-06 14:01:15", user: "James O'Brien", action: "INCIDENT_UPDATED", category: "incident", detail: "Incident INC-2851 — Physical security dispatched to Vault Corridor", ip: "10.0.1.48", severity: "high" },
  { id: "AUD-8797", time: "2026-06-06 13:58:02", user: "Admin Chen", action: "PERSON_IDENTIFIED", category: "person", detail: "Suspended employee Thomas Weber identified via face recognition at Vault Corridor", ip: "system", severity: "critical" },
  { id: "AUD-8796", time: "2026-06-06 13:55:11", user: "System", action: "ACCESS_DENIED", category: "access", detail: "Access denied at Vault Level 5 — Thomas Weber (suspended status)", ip: "system", severity: "critical" },
  { id: "AUD-8795", time: "2026-06-06 13:31:08", user: "System", action: "FACE_MATCH_FAILURE", category: "detection", detail: "3 consecutive face match failures — David Kim at Server Room (not enrolled)", ip: "system", severity: "high" },
  { id: "AUD-8794", time: "2026-06-06 13:00:00", user: "Admin Chen", action: "USER_CREATED", category: "admin", detail: "New user account created: Yuki Tanaka (Digital Banking — Operator)", ip: "10.0.1.45", severity: "low" },
  { id: "AUD-8793", time: "2026-06-06 12:45:00", user: "System", action: "CAMERA_OFFLINE", category: "camera", detail: "CAM-12 brightness degraded below threshold (48%). Alert ALT-005 raised.", ip: "system", severity: "medium" },
  { id: "AUD-8792", time: "2026-06-06 12:30:22", user: "Maya Patel", action: "FACE_ENROLLED", category: "person", detail: "Face enrollment completed for Ahmed Al-Hassan — all 5 angles captured (avg quality: 91%)", ip: "10.0.1.52", severity: "low" },
  { id: "AUD-8791", time: "2026-06-06 12:00:00", user: "Admin Chen", action: "SETTINGS_UPDATED", category: "system", detail: "AI recognition confidence threshold updated: 80% → 85%", ip: "10.0.1.45", severity: "medium" },
  { id: "AUD-8790", time: "2026-06-06 11:30:00", user: "Admin Chen", action: "INCIDENT_CLOSED", category: "incident", detail: "Incident INC-2847 resolved and closed — Blacklist detection at Main Entrance", ip: "10.0.1.45", severity: "high" },
  { id: "AUD-8789", time: "2026-06-06 11:20:33", user: "System", action: "BLACKLIST_MATCH", category: "detection", detail: "Blacklisted individual detected at Main Entrance — CAM-01. Access denied.", ip: "system", severity: "critical" },
  { id: "AUD-8788", time: "2026-06-06 09:00:05", user: "James O'Brien", action: "USER_LOGIN", category: "auth", detail: "User login successful — James O'Brien, 2FA verified, IP: 10.0.1.48", ip: "10.0.1.48", severity: "low" },
  { id: "AUD-8787", time: "2026-06-06 09:00:01", user: "Admin Chen", action: "USER_LOGIN", category: "auth", detail: "User login successful — Admin Chen, 2FA verified, IP: 10.0.1.45", ip: "10.0.1.45", severity: "low" },
];

const CATEGORY_CONFIG: Record<string, { color: string; icon: any; label: string }> = {
  alert: { color: "#ef4444", icon: AlertTriangle, label: "Alert" },
  detection: { color: "#f59e0b", icon: ScanFace, label: "Detection" },
  camera: { color: "#3b82f6", icon: Camera, label: "Camera" },
  incident: { color: "#ea580c", icon: AlertTriangle, label: "Incident" },
  person: { color: "#10b981", icon: User, label: "Person" },
  access: { color: "#dc2626", icon: Shield, label: "Access" },
  admin: { color: "#8b5cf6", icon: Settings, label: "Admin" },
  system: { color: "#64748b", icon: Settings, label: "System" },
  auth: { color: "#0ea5e9", icon: Shield, label: "Auth" },
};

const SEVERITY_CONFIG: Record<string, { bg: string; color: string }> = {
  critical: { bg: "rgba(220,38,38,0.1)", color: "#ef4444" },
  high: { bg: "rgba(234,88,12,0.1)", color: "#ea580c" },
  medium: { bg: "rgba(245,158,11,0.1)", color: "#f59e0b" },
  low: { bg: "rgba(100,116,139,0.1)", color: "#64748b" },
};

export function AuditLogModule() {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [selectedLog, setSelectedLog] = useState<typeof AUDIT_LOGS[0] | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 12;

  const filtered = AUDIT_LOGS.filter((log) => {
    const matchSearch = !search || log.action.toLowerCase().includes(search.toLowerCase()) || log.user.toLowerCase().includes(search.toLowerCase()) || log.detail.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCategory === "all" || log.category === filterCategory;
    const matchSev = filterSeverity === "all" || log.severity === filterSeverity;
    return matchSearch && matchCat && matchSev;
  });

  const paged = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>Audit Log</h1>
            <p style={{ color: "#64748b", fontSize: "11px" }}>{AUDIT_LOGS.length} entries today · Complete activity trail</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border" style={{ background: "var(--muted)", borderColor: "var(--border)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>
            <Download className="w-3.5 h-3.5" /> Export Log
          </button>
        </div>

        <div className="flex gap-2 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 min-w-40" style={{ background: "var(--muted)" }}>
            <Search className="w-3.5 h-3.5" style={{ color: "#475569" }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search audit events..." className="bg-transparent outline-none flex-1" style={{ color: "#e2e8f0", fontSize: "12px" }} />
            {search && <button onClick={() => setSearch("")}><X className="w-3 h-3" style={{ color: "#475569" }} /></button>}
          </div>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="px-3 py-1.5 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", border: "none" }}>
            <option value="all">All Categories</option>
            {Object.entries(CATEGORY_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} className="px-3 py-1.5 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", border: "none" }}>
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
            {paged.map((log) => {
              const catCfg = CATEGORY_CONFIG[log.category] || CATEGORY_CONFIG.system;
              const sevCfg = SEVERITY_CONFIG[log.severity];
              const Icon = catCfg.icon;
              const isSelected = selectedLog?.id === log.id;
              return (
                <div
                  key={log.id}
                  className="flex items-start gap-4 px-4 py-3 cursor-pointer transition-all"
                  style={{
                    borderBottom: "1px solid rgba(30,58,138,0.08)",
                    background: isSelected ? "rgba(29,126,232,0.06)" : "transparent",
                    borderLeft: `3px solid ${isSelected ? "#1d7ee8" : "transparent"}`,
                  }}
                  onClick={() => setSelectedLog(isSelected ? null : log)}
                  onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                  onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                >
                  {/* Icon */}
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: catCfg.color + "15" }}>
                    <Icon className="w-3.5 h-3.5" style={{ color: catCfg.color }} />
                  </div>

                  {/* Main content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-0.5 flex-wrap">
                      <span style={{ color: "#475569", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{log.time}</span>
                      <span className="px-1.5 py-0.5 rounded" style={{ background: catCfg.color + "15", color: catCfg.color, fontSize: "9px", fontWeight: 500 }}>
                        {catCfg.label.toUpperCase()}
                      </span>
                      <span className="px-1.5 py-0.5 rounded" style={{ background: sevCfg.bg, color: sevCfg.color, fontSize: "9px", fontWeight: 500, textTransform: "uppercase" }}>
                        {log.severity}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span style={{ color: "#94a3b8", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>
                        {log.action}
                      </span>
                      <span style={{ color: "#334155" }}>·</span>
                      <span style={{ color: "#60a5fa", fontSize: "11px" }}>{log.user}</span>
                    </div>
                    <p style={{ color: "#64748b", fontSize: "11px", lineHeight: 1.4 }}>{log.detail}</p>
                  </div>

                  <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", flexShrink: 0 }}>
                    {log.id}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 flex-shrink-0" style={{ borderTop: "1px solid var(--border)" }}>
            <span style={{ color: "#475569", fontSize: "11px" }}>
              Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length} entries
            </span>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg" style={{ color: page === 1 ? "#1e3a5f" : "#94a3b8", cursor: page === 1 ? "not-allowed" : "pointer" }}>
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => setPage(p)} className="w-7 h-7 rounded-lg" style={{ background: page === p ? "rgba(29,126,232,0.2)" : "transparent", color: page === p ? "#60a5fa" : "#475569", fontSize: "12px", cursor: "pointer" }}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg" style={{ color: page === totalPages ? "#1e3a5f" : "#94a3b8", cursor: page === totalPages ? "not-allowed" : "pointer" }}>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Log detail */}
        {selectedLog && (
          <div className="w-64 flex-shrink-0 overflow-y-auto" style={{ background: "var(--card)", borderLeft: "1px solid var(--border)", scrollbarWidth: "thin" }}>
            <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--border)" }}>
              <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500 }}>Event Detail</span>
              <button onClick={() => setSelectedLog(null)} style={{ color: "#475569", cursor: "pointer" }}><X className="w-4 h-4" /></button>
            </div>
            <div className="p-4 space-y-3">
              {(() => {
                const catCfg = CATEGORY_CONFIG[selectedLog.category] || CATEGORY_CONFIG.system;
                const sevCfg = SEVERITY_CONFIG[selectedLog.severity];
                const Icon = catCfg.icon;
                return (
                  <>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: catCfg.color + "15" }}>
                        <Icon className="w-4 h-4" style={{ color: catCfg.color }} />
                      </div>
                      <div>
                        <div style={{ color: catCfg.color, fontSize: "10px" }}>{catCfg.label.toUpperCase()}</div>
                        <div style={{ color: sevCfg.color, fontSize: "10px" }}>{selectedLog.severity.toUpperCase()}</div>
                      </div>
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>{selectedLog.action}</div>
                    <p style={{ color: "#64748b", fontSize: "11px", lineHeight: 1.5 }}>{selectedLog.detail}</p>
                    {[{ label: "Event ID", value: selectedLog.id }, { label: "Timestamp", value: selectedLog.time }, { label: "User", value: selectedLog.user }, { label: "Source IP", value: selectedLog.ip }].map((item) => (
                      <div key={item.label} className="flex justify-between py-1.5" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
                        <span style={{ color: "#475569", fontSize: "11px" }}>{item.label}</span>
                        <span style={{ color: "#94a3b8", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</span>
                      </div>
                    ))}
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
