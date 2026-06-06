import { useState } from "react";
import {
  AlertTriangle, Search, Filter, CheckCircle, Clock, X,
  Eye, UserCheck, Zap, ChevronDown, Camera, User, Bell, RefreshCw
} from "lucide-react";

const ALERTS = [
  { id: "ALT-001", type: "Unknown Person Detected", camera: "ATM Zone B — CAM-08", time: "2026-06-06 14:28:14", priority: "critical", status: "open", operator: "Unassigned", description: "Unregistered individual loitering at ATM Zone B for 4+ minutes. Face not in database.", location: "Branch B" },
  { id: "ALT-002", type: "Camera Offline", camera: "Branch A Entry — CAM-07", time: "2026-06-06 14:18:42", priority: "high", status: "investigating", operator: "J. O'Brien", description: "CAM-07 lost network connectivity. Last ping 12 minutes ago. Physical check required.", location: "Branch A" },
  { id: "ALT-003", type: "Restricted Zone Access Attempt", camera: "Vault Corridor — CAM-03", time: "2026-06-06 13:55:11", priority: "critical", status: "acknowledged", operator: "J. O'Brien", description: "Unauthorized face match attempted at Vault Level 5 door. Access denied. Identity: TW (suspended).", location: "HQ — Basement B1" },
  { id: "ALT-004", type: "Face Match Failure — 3 Consecutive", camera: "Server Room — CAM-06", time: "2026-06-06 13:31:08", priority: "high", status: "open", operator: "Unassigned", description: "Employee David Kim failed face authentication 3 times at server room entry. Not yet enrolled.", location: "HQ — Floor 3" },
  { id: "ALT-005", type: "Low Lighting Detected", camera: "Night Depository — CAM-12", time: "2026-06-06 12:45:00", priority: "medium", status: "open", operator: "Unassigned", description: "Brightness dropped below threshold (48%). Face detection accuracy significantly impaired.", location: "HQ — External" },
  { id: "ALT-006", type: "Blacklisted Person Detected", camera: "Main Entrance — CAM-01", time: "2026-06-06 11:20:33", priority: "critical", status: "resolved", operator: "Admin Chen", description: "Individual on branch blacklist detected at main entrance. Security alerted. Person left premises.", location: "HQ — Ground Floor" },
  { id: "ALT-007", type: "Unusual Hours Access", camera: "Executive Floor — CAM-04", time: "2026-06-06 03:14:22", priority: "high", status: "resolved", operator: "Admin Chen", description: "Access detected at 03:14 on a non-business day by Marcus Johnson. Access log reviewed and cleared.", location: "HQ — Floor 12" },
  { id: "ALT-008", type: "Camera Tampering Suspected", camera: "Parking Deck North — CAM-05", time: "2026-06-06 09:12:55", priority: "medium", status: "investigating", operator: "J. O'Brien", description: "Camera angle has shifted by 15° from configured baseline. Physical inspection dispatched.", location: "HQ — External" },
];

const PRIORITY_CONFIG: Record<string, { bg: string; color: string; border: string }> = {
  critical: { bg: "rgba(220,38,38,0.1)", color: "#ef4444", border: "rgba(220,38,38,0.3)" },
  high: { bg: "rgba(234,88,12,0.1)", color: "#ea580c", border: "rgba(234,88,12,0.3)" },
  medium: { bg: "rgba(217,119,6,0.1)", color: "#d97706", border: "rgba(217,119,6,0.3)" },
  low: { bg: "rgba(37,99,235,0.1)", color: "#3b82f6", border: "rgba(37,99,235,0.3)" },
};

const STATUS_CONFIG: Record<string, { bg: string; color: string }> = {
  open: { bg: "rgba(239,68,68,0.1)", color: "#ef4444" },
  acknowledged: { bg: "rgba(245,158,11,0.1)", color: "#f59e0b" },
  investigating: { bg: "rgba(14,165,233,0.1)", color: "#0ea5e9" },
  resolved: { bg: "rgba(16,185,129,0.1)", color: "#10b981" },
};

export function AlertCenterModule() {
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedAlert, setSelectedAlert] = useState<typeof ALERTS[0] | null>(null);
  const [alerts, setAlerts] = useState(ALERTS);

  const filtered = alerts.filter((a) => {
    const matchSearch = !search || a.type.toLowerCase().includes(search.toLowerCase()) || a.camera.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase());
    const matchPriority = filterPriority === "all" || a.priority === filterPriority;
    const matchStatus = filterStatus === "all" || a.status === filterStatus;
    return matchSearch && matchPriority && matchStatus;
  });

  const updateStatus = (id: string, newStatus: string) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status: newStatus } : a));
    if (selectedAlert?.id === id) setSelectedAlert((a) => a ? { ...a, status: newStatus } : null);
  };

  const counts = { critical: alerts.filter((a) => a.priority === "critical" && a.status !== "resolved").length, high: alerts.filter((a) => a.priority === "high" && a.status !== "resolved").length, open: alerts.filter((a) => a.status === "open").length };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>Alert Center</h1>
            <p style={{ color: "#64748b", fontSize: "11px" }}>Real-time security incident management</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>

        {/* Summary badges */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {[
            { label: "Critical Active", count: counts.critical, color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
            { label: "High Priority", count: counts.high, color: "#ea580c", bg: "rgba(234,88,12,0.1)" },
            { label: "Open Alerts", count: counts.open, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
            { label: "Total Today", count: alerts.length, color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: s.bg, border: `1px solid ${s.color}30` }}>
              <span style={{ color: s.color, fontSize: "16px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1 }}>{s.count}</span>
              <span style={{ color: s.color, fontSize: "11px", opacity: 0.8 }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 min-w-40" style={{ background: "var(--muted)" }}>
            <Search className="w-3.5 h-3.5" style={{ color: "#475569" }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search alerts..." className="bg-transparent outline-none flex-1" style={{ color: "#e2e8f0", fontSize: "12px" }} />
          </div>
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="px-3 py-1.5 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", border: "none" }}>
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-1.5 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", border: "none" }}>
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Alert list */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          {filtered.map((alert) => {
            const pCfg = PRIORITY_CONFIG[alert.priority];
            const sCfg = STATUS_CONFIG[alert.status];
            const isSelected = selectedAlert?.id === alert.id;
            return (
              <div
                key={alert.id}
                className="flex items-start gap-4 p-4 cursor-pointer transition-all"
                style={{
                  borderBottom: "1px solid rgba(30,58,138,0.1)",
                  background: isSelected ? "rgba(29,126,232,0.06)" : "transparent",
                  borderLeft: `3px solid ${isSelected ? "#1d7ee8" : alert.status === "open" && alert.priority === "critical" ? "#ef4444" : "transparent"}`,
                }}
                onClick={() => setSelectedAlert(isSelected ? null : alert)}
                onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
              >
                {/* Priority indicator */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: pCfg.bg, border: `1px solid ${pCfg.border}` }}
                >
                  <AlertTriangle className="w-4 h-4" style={{ color: pCfg.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500 }}>{alert.type}</span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="px-2 py-0.5 rounded-full capitalize" style={{ background: pCfg.bg, color: pCfg.color, fontSize: "10px", fontWeight: 500 }}>
                        {alert.priority}
                      </span>
                      <span className="px-2 py-0.5 rounded-full capitalize" style={{ background: sCfg.bg, color: sCfg.color, fontSize: "10px", fontWeight: 500 }}>
                        {alert.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Camera className="w-3 h-3" style={{ color: "#475569" }} />
                      <span style={{ color: "#64748b", fontSize: "11px" }}>{alert.camera}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" style={{ color: "#475569" }} />
                      <span style={{ color: "#64748b", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{alert.time.split(" ")[1]}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" style={{ color: "#475569" }} />
                      <span style={{ color: "#64748b", fontSize: "11px" }}>{alert.operator}</span>
                    </div>
                  </div>
                  <p style={{ color: "#475569", fontSize: "11px", marginTop: "4px", lineHeight: 1.4 }}>{alert.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Alert detail */}
        {selectedAlert && (
          <div className="w-72 flex-shrink-0 overflow-y-auto" style={{ background: "var(--card)", borderLeft: "1px solid var(--border)", scrollbarWidth: "thin" }}>
            <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--border)" }}>
              <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500 }}>Alert Details</span>
              <button onClick={() => setSelectedAlert(null)} style={{ color: "#475569", cursor: "pointer" }}><X className="w-4 h-4" /></button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full capitalize" style={{ background: PRIORITY_CONFIG[selectedAlert.priority].bg, color: PRIORITY_CONFIG[selectedAlert.priority].color, fontSize: "10px", fontWeight: 500 }}>
                    {selectedAlert.priority}
                  </span>
                  <span className="px-2 py-0.5 rounded-full capitalize" style={{ background: STATUS_CONFIG[selectedAlert.status].bg, color: STATUS_CONFIG[selectedAlert.status].color, fontSize: "10px", fontWeight: 500 }}>
                    {selectedAlert.status}
                  </span>
                </div>
                <h3 className="text-white mb-1" style={{ fontSize: "13px", fontWeight: 600 }}>{selectedAlert.type}</h3>
                <p style={{ color: "#475569", fontSize: "11px", lineHeight: 1.5 }}>{selectedAlert.description}</p>
              </div>

              {[{ label: "Alert ID", value: selectedAlert.id }, { label: "Camera", value: selectedAlert.camera }, { label: "Location", value: selectedAlert.location }, { label: "Time", value: selectedAlert.time }, { label: "Assigned To", value: selectedAlert.operator }].map((item) => (
                <div key={item.label} className="flex justify-between py-1.5" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
                  <span style={{ color: "#475569", fontSize: "11px" }}>{item.label}</span>
                  <span style={{ color: "#94a3b8", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", textAlign: "right", maxWidth: "150px" }}>{item.value}</span>
                </div>
              ))}

              <div className="space-y-2 pt-2">
                {selectedAlert.status === "open" && (
                  <button onClick={() => updateStatus(selectedAlert.id, "acknowledged")} className="w-full py-2 rounded-lg flex items-center justify-center gap-2" style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(245,158,11,0.2)" }}>
                    <CheckCircle className="w-3.5 h-3.5" /> Acknowledge
                  </button>
                )}
                {(selectedAlert.status === "open" || selectedAlert.status === "acknowledged") && (
                  <button onClick={() => updateStatus(selectedAlert.id, "investigating")} className="w-full py-2 rounded-lg flex items-center justify-center gap-2" style={{ background: "rgba(14,165,233,0.1)", color: "#0ea5e9", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(14,165,233,0.2)" }}>
                    <Eye className="w-3.5 h-3.5" /> Investigate
                  </button>
                )}
                {selectedAlert.status !== "resolved" && (
                  <button onClick={() => updateStatus(selectedAlert.id, "resolved")} className="w-full py-2 rounded-lg flex items-center justify-center gap-2" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <CheckCircle className="w-3.5 h-3.5" /> Mark Resolved
                  </button>
                )}
                <button className="w-full py-2 rounded-lg flex items-center justify-center gap-2" style={{ background: "rgba(139,92,246,0.1)", color: "#8b5cf6", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(139,92,246,0.2)" }}>
                  <Zap className="w-3.5 h-3.5" /> Create Incident
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
