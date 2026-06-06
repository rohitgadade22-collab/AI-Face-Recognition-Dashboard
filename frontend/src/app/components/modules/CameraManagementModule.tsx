import { useState } from "react";
import {
  Plus, Search, Edit, Trash2, Power, Eye, Filter, MapPin,
  Wifi, WifiOff, Activity, RefreshCw, Settings, Camera, X
} from "lucide-react";

const CAMERAS = [
  { id: "CAM-01", name: "Main Entrance", location: "HQ — Ground Floor", ip: "192.168.1.101", port: 554, status: "online", type: "PTZ", resolution: "4K", fps: 30, health: 98, lastActivity: "2 secs ago", monitoring: true, zone: "Public" },
  { id: "CAM-02", name: "ATM Zone A", location: "HQ — Ground Floor", ip: "192.168.1.102", port: 554, status: "online", type: "Fixed", resolution: "1080p", fps: 25, health: 95, lastActivity: "4 secs ago", monitoring: true, zone: "Restricted" },
  { id: "CAM-03", name: "Vault Corridor", location: "HQ — Basement B1", ip: "192.168.1.103", port: 554, status: "online", type: "Fixed", resolution: "4K", fps: 30, health: 97, lastActivity: "1 sec ago", monitoring: true, zone: "High Security" },
  { id: "CAM-04", name: "Executive Floor", location: "HQ — Floor 12", ip: "192.168.1.104", port: 554, status: "online", type: "PTZ", resolution: "4K", fps: 30, health: 99, lastActivity: "3 secs ago", monitoring: true, zone: "Restricted" },
  { id: "CAM-05", name: "Parking Deck North", location: "HQ — External", ip: "192.168.1.105", port: 554, status: "online", type: "Fixed", resolution: "1080p", fps: 20, health: 84, lastActivity: "5 secs ago", monitoring: true, zone: "Public" },
  { id: "CAM-06", name: "Server Room", location: "HQ — Floor 3", ip: "192.168.1.106", port: 554, status: "online", type: "Fixed", resolution: "1080p", fps: 25, health: 97, lastActivity: "2 secs ago", monitoring: true, zone: "High Security" },
  { id: "CAM-07", name: "Branch A Entry", location: "Branch A", ip: "192.168.2.101", port: 554, status: "offline", type: "Fixed", resolution: "1080p", fps: 25, health: 0, lastActivity: "12 mins ago", monitoring: false, zone: "Public" },
  { id: "CAM-08", name: "ATM Zone B", location: "Branch B", ip: "192.168.3.101", port: 554, status: "online", type: "Fixed", resolution: "1080p", fps: 25, health: 91, lastActivity: "3 secs ago", monitoring: true, zone: "Restricted" },
  { id: "CAM-09", name: "Customer Hall", location: "HQ — Ground Floor", ip: "192.168.1.109", port: 554, status: "online", type: "PTZ", resolution: "4K", fps: 30, health: 99, lastActivity: "1 sec ago", monitoring: true, zone: "Public" },
  { id: "CAM-10", name: "Loading Bay", location: "HQ — External", ip: "192.168.1.110", port: 554, status: "maintenance", type: "Fixed", resolution: "720p", fps: 15, health: 0, lastActivity: "1 day ago", monitoring: false, zone: "Restricted" },
];

function StatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { bg: string; color: string }> = {
    online: { bg: "rgba(16,185,129,0.12)", color: "#10b981" },
    offline: { bg: "rgba(239,68,68,0.12)", color: "#ef4444" },
    maintenance: { bg: "rgba(245,158,11,0.12)", color: "#f59e0b" },
  };
  const c = cfg[status] || cfg.offline;
  return (
    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full" style={{ background: c.bg }}>
      <div className="w-1.5 h-1.5 rounded-full" style={{ background: c.color, boxShadow: status === "online" ? `0 0 4px ${c.color}` : "none" }} />
      <span style={{ color: c.color, fontSize: "10px", fontWeight: 500, textTransform: "capitalize" }}>{status}</span>
    </div>
  );
}

export function CameraManagementModule() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedCam, setSelectedCam] = useState<typeof CAMERAS[0] | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = CAMERAS.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="h-full flex overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>Camera Management</h1>
              <p style={{ color: "#64748b", fontSize: "11px" }}>
                {CAMERAS.filter((c) => c.status === "online").length} online · {CAMERAS.filter((c) => c.status === "offline").length} offline · {CAMERAS.length} total
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all"
              style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", color: "white", fontSize: "12px", cursor: "pointer" }}
            >
              <Plus className="w-3.5 h-3.5" /> Add Camera
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 min-w-40" style={{ background: "var(--muted)" }}>
              <Search className="w-3.5 h-3.5" style={{ color: "#475569" }} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search cameras..." className="bg-transparent outline-none flex-1" style={{ color: "#e2e8f0", fontSize: "12px" }} />
            </div>
            {["all", "online", "offline", "maintenance"].map((s) => (
              <button key={s} onClick={() => setFilterStatus(s)} className="px-3 py-1.5 rounded-lg capitalize transition-all"
                style={{ background: filterStatus === s ? "rgba(29,126,232,0.15)" : "var(--muted)", color: filterStatus === s ? "#60a5fa" : "#64748b", border: `1px solid ${filterStatus === s ? "rgba(29,126,232,0.25)" : "transparent"}`, fontSize: "12px", cursor: "pointer" }}>
                {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          <table className="w-full">
            <thead style={{ position: "sticky", top: 0, background: "var(--card)", zIndex: 1 }}>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["Camera", "Location & IP", "Type / Resolution", "Status", "Health", "Monitoring", "Last Activity", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left" style={{ color: "#475569", fontSize: "10px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((cam) => (
                <tr
                  key={cam.id}
                  className="transition-all cursor-pointer"
                  style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}
                  onClick={() => setSelectedCam(cam)}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(29,126,232,0.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(29,126,232,0.1)" }}>
                        <Camera className="w-4 h-4" style={{ color: "#1d7ee8" }} />
                      </div>
                      <div>
                        <div style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: 500 }}>{cam.name}</div>
                        <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <MapPin className="w-3 h-3" style={{ color: "#475569" }} />
                      <span style={{ color: "#94a3b8", fontSize: "11px" }}>{cam.location}</span>
                    </div>
                    <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.ip}:{cam.port}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div style={{ color: "#94a3b8", fontSize: "11px" }}>{cam.type}</div>
                    <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.resolution} · {cam.fps}fps</div>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={cam.status} /></td>
                  <td className="px-4 py-3">
                    {cam.status === "online" ? (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(30,58,138,0.2)", width: "60px" }}>
                          <div className="h-full rounded-full" style={{ width: `${cam.health}%`, background: cam.health >= 90 ? "#10b981" : cam.health >= 70 ? "#f59e0b" : "#ef4444" }} />
                        </div>
                        <span style={{ color: "#94a3b8", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.health}%</span>
                      </div>
                    ) : (
                      <span style={{ color: "#334155", fontSize: "11px" }}>N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div
                      className="w-8 h-4 rounded-full relative transition-all cursor-pointer"
                      style={{ background: cam.monitoring ? "#1d7ee8" : "#334155" }}
                    >
                      <div
                        className="absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all"
                        style={{ left: cam.monitoring ? "18px" : "2px" }}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3" style={{ color: "#64748b", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.lastActivity}</td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded transition-all" title="View" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#3b82f6")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")} onClick={() => setSelectedCam(cam)}>
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded transition-all" title="Edit" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#f59e0b")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded transition-all" title="Restart" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#10b981")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded transition-all" title="Delete" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#ef4444")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail panel */}
      {selectedCam && (
        <div className="w-72 flex-shrink-0 overflow-y-auto" style={{ background: "var(--card)", borderLeft: "1px solid var(--border)", scrollbarWidth: "thin" }}>
          <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--border)" }}>
            <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500 }}>Camera Details</span>
            <button onClick={() => setSelectedCam(null)} style={{ color: "#475569", cursor: "pointer" }}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-4">
            {/* Preview */}
            <div className="rounded-xl flex items-center justify-center" style={{ height: "120px", background: "#050810", border: "1px solid rgba(29,126,232,0.15)" }}>
              <Camera className="w-8 h-8" style={{ color: selectedCam.status === "online" ? "#1d7ee8" : "#334155" }} />
            </div>

            <div>
              <h3 className="text-white mb-0.5" style={{ fontSize: "14px", fontWeight: 600 }}>{selectedCam.name}</h3>
              <StatusBadge status={selectedCam.status} />
            </div>

            {[
              { label: "Camera ID", value: selectedCam.id },
              { label: "IP Address", value: `${selectedCam.ip}:${selectedCam.port}` },
              { label: "Location", value: selectedCam.location },
              { label: "Type", value: selectedCam.type },
              { label: "Resolution", value: `${selectedCam.resolution} @ ${selectedCam.fps}fps` },
              { label: "Zone", value: selectedCam.zone },
              { label: "Last Activity", value: selectedCam.lastActivity },
            ].map((item) => (
              <div key={item.label} className="flex justify-between py-1.5" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
                <span style={{ color: "#475569", fontSize: "11px" }}>{item.label}</span>
                <span style={{ color: "#94a3b8", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</span>
              </div>
            ))}

            <div className="space-y-2 pt-2">
              <button className="w-full py-2 rounded-lg flex items-center justify-center gap-2" style={{ background: "rgba(29,126,232,0.15)", color: "#60a5fa", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(29,126,232,0.2)" }}>
                <Settings className="w-3.5 h-3.5" /> Configure Camera
              </button>
              <button className="w-full py-2 rounded-lg flex items-center justify-center gap-2" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(16,185,129,0.2)" }}>
                <Eye className="w-3.5 h-3.5" /> View Live Feed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Camera Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }}>
          <div className="w-full max-w-md rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>Add New Camera</h2>
              <button onClick={() => setShowAddModal(false)} style={{ color: "#475569", cursor: "pointer" }}><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-3">
              {[{ label: "Camera Name", placeholder: "e.g. Branch C Entrance" }, { label: "IP Address", placeholder: "192.168.x.xxx" }, { label: "RTSP Port", placeholder: "554" }, { label: "Location", placeholder: "Building — Floor/Zone" }].map((f) => (
                <div key={f.label}>
                  <label className="block mb-1.5" style={{ color: "#64748b", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>{f.label}</label>
                  <input placeholder={f.placeholder} className="w-full px-3 py-2 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#e2e8f0", fontSize: "12px", border: "1px solid var(--border)" }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 rounded-lg" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 rounded-lg" style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", color: "white", fontSize: "12px", cursor: "pointer" }}>Add Camera</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
