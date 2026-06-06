import { useState } from "react";
import {
  Grid3X3, Maximize2, Camera, Users, AlertTriangle, Activity,
  RotateCcw, Screenshot, Wifi, WifiOff, Sun, Eye, X, ZoomIn
} from "lucide-react";

const CAMERAS = [
  { id: "CAM-01", name: "Main Entrance", location: "HQ — Ground Floor", status: "online", persons: 3, detections: 12, alerts: 0, brightness: 89, sharpness: 94, health: 98 },
  { id: "CAM-02", name: "ATM Zone A", location: "HQ — Ground Floor", status: "online", persons: 1, detections: 4, alerts: 0, brightness: 76, sharpness: 88, health: 95 },
  { id: "CAM-03", name: "Vault Corridor", location: "HQ — Basement B1", status: "online", persons: 0, detections: 0, alerts: 0, brightness: 65, sharpness: 91, health: 97 },
  { id: "CAM-04", name: "Executive Floor", location: "HQ — Floor 12", status: "online", persons: 2, detections: 6, alerts: 0, brightness: 92, sharpness: 96, health: 99 },
  { id: "CAM-05", name: "Parking Deck North", location: "HQ — External", status: "online", persons: 5, detections: 18, alerts: 1, brightness: 55, sharpness: 72, health: 84 },
  { id: "CAM-06", name: "Server Room", location: "HQ — Floor 3", status: "online", persons: 1, detections: 2, alerts: 0, brightness: 88, sharpness: 93, health: 97 },
  { id: "CAM-07", name: "Branch A Entry", location: "Branch A", status: "offline", persons: 0, detections: 0, alerts: 1, brightness: 0, sharpness: 0, health: 0 },
  { id: "CAM-08", name: "ATM Zone B", location: "Branch B", status: "online", persons: 2, detections: 8, alerts: 1, brightness: 81, sharpness: 85, health: 91 },
  { id: "CAM-09", name: "Customer Hall", location: "HQ — Ground Floor", status: "online", persons: 7, detections: 29, alerts: 0, brightness: 94, sharpness: 97, health: 99 },
  { id: "CAM-10", name: "Loading Bay", location: "HQ — External", status: "maintenance", persons: 0, detections: 0, alerts: 0, brightness: 0, sharpness: 0, health: 0 },
  { id: "CAM-11", name: "IT Security Floor", location: "HQ — Floor 8", status: "online", persons: 4, detections: 11, alerts: 0, brightness: 86, sharpness: 90, health: 96 },
  { id: "CAM-12", name: "Night Depository", location: "HQ — External", status: "online", persons: 1, detections: 3, alerts: 1, brightness: 48, sharpness: 68, health: 79 },
];

const FEED_COLORS = ["#1d4ed8", "#7c3aed", "#0891b2", "#059669", "#b45309", "#9d174d", "#374151"];

function getBarColor(val: number) {
  if (val >= 85) return "#10b981";
  if (val >= 65) return "#f59e0b";
  return "#ef4444";
}

function CameraCard({ cam, onFullscreen }: { cam: typeof CAMERAS[0]; onFullscreen: () => void }) {
  const feedColor = FEED_COLORS[parseInt(cam.id.split("-")[1]) % FEED_COLORS.length];
  const isOnline = cam.status === "online";
  const isOffline = cam.status === "offline";

  return (
    <div
      className="rounded-xl border overflow-hidden transition-all group"
      style={{
        background: "var(--card)",
        borderColor: cam.alerts > 0 ? "rgba(239,68,68,0.3)" : "var(--border)",
        boxShadow: cam.alerts > 0 ? "0 0 12px rgba(239,68,68,0.1)" : "none",
      }}
    >
      {/* Feed preview */}
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: "140px", background: isOnline ? feedColor + "12" : "#050810" }}
      >
        {isOnline ? (
          <>
            {/* Simulated feed content */}
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, ${feedColor}18 0%, transparent 60%)`,
            }} />

            {/* Person count indicators */}
            {cam.persons > 0 && (
              <div className="absolute inset-0 flex items-center justify-around px-4">
                {Array.from({ length: Math.min(cam.persons, 3) }).map((_, i) => (
                  <div key={i} className="text-center">
                    <div
                      className="w-8 h-10 rounded-t-full mx-auto mb-0.5"
                      style={{ background: feedColor + "30", border: `1px solid ${feedColor}60` }}
                    />
                    <div className="w-12 h-2 rounded" style={{ background: feedColor + "20" }} />
                  </div>
                ))}
              </div>
            )}

            {/* Alert overlay */}
            {cam.alerts > 0 && (
              <div
                className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded"
                style={{ background: "rgba(239,68,68,0.9)", animation: "pulse 1.5s ease-in-out infinite" }}
              >
                <AlertTriangle className="w-2.5 h-2.5 text-white" />
                <span style={{ color: "white", fontSize: "9px", fontWeight: 600 }}>ALERT</span>
              </div>
            )}

            {/* Detection count */}
            {cam.detections > 0 && (
              <div className="absolute bottom-2 left-2 flex items-center gap-1 px-1.5 py-0.5 rounded" style={{ background: "rgba(10,14,26,0.8)" }}>
                <Eye className="w-2.5 h-2.5" style={{ color: "#60a5fa" }} />
                <span style={{ color: "#60a5fa", fontSize: "9px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.detections}</span>
              </div>
            )}

            {/* Person count badge */}
            {cam.persons > 0 && (
              <div className="absolute bottom-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded" style={{ background: "rgba(10,14,26,0.8)" }}>
                <Users className="w-2.5 h-2.5" style={{ color: "#10b981" }} />
                <span style={{ color: "#10b981", fontSize: "9px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.persons}</span>
              </div>
            )}

            {/* LIVE badge */}
            <div className="absolute top-2 left-2 flex items-center gap-1 px-1.5 py-0.5 rounded" style={{ background: "rgba(10,14,26,0.7)" }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10b981", boxShadow: "0 0 4px #10b981" }} />
              <span style={{ color: "#10b981", fontSize: "9px", fontFamily: "'JetBrains Mono', monospace" }}>LIVE</span>
            </div>

            {/* Hover controls */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
              <button
                className="p-2 rounded-lg transition-all"
                style={{ background: "rgba(10,14,26,0.85)", color: "#94a3b8", cursor: "pointer" }}
                onClick={onFullscreen}
                title="Fullscreen"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button className="p-2 rounded-lg" style={{ background: "rgba(10,14,26,0.85)", color: "#94a3b8", cursor: "pointer" }} title="Screenshot">
                <Camera className="w-3.5 h-3.5" />
              </button>
              <button className="p-2 rounded-lg" style={{ background: "rgba(10,14,26,0.85)", color: "#94a3b8", cursor: "pointer" }} title="Restart">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        ) : (
          <div className="text-center">
            {isOffline ? (
              <>
                <WifiOff className="w-6 h-6 mx-auto mb-1" style={{ color: "#ef4444" }} />
                <span style={{ color: "#ef4444", fontSize: "10px" }}>Offline</span>
              </>
            ) : (
              <>
                <Activity className="w-6 h-6 mx-auto mb-1" style={{ color: "#f59e0b" }} />
                <span style={{ color: "#f59e0b", fontSize: "10px" }}>Maintenance</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Camera info */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: 500 }}>{cam.name}</div>
            <div style={{ color: "#475569", fontSize: "10px" }}>{cam.id} · {cam.location}</div>
          </div>
          <div
            className="flex items-center gap-1 px-1.5 py-0.5 rounded"
            style={{
              background: isOnline ? "rgba(16,185,129,0.1)" : isOffline ? "rgba(239,68,68,0.1)" : "rgba(245,158,11,0.1)",
            }}
          >
            {isOnline ? <Wifi className="w-2.5 h-2.5" style={{ color: "#10b981" }} /> : isOffline ? <WifiOff className="w-2.5 h-2.5" style={{ color: "#ef4444" }} /> : <Activity className="w-2.5 h-2.5" style={{ color: "#f59e0b" }} />}
            <span style={{ color: isOnline ? "#10b981" : isOffline ? "#ef4444" : "#f59e0b", fontSize: "9px", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
              {cam.status}
            </span>
          </div>
        </div>

        {isOnline && (
          <div className="space-y-1.5">
            {[["Brightness", cam.brightness], ["Sharpness", cam.sharpness], ["Health", cam.health]].map(([label, val]) => (
              <div key={label} className="flex items-center gap-2">
                <span style={{ color: "#334155", fontSize: "9px", width: "52px", flexShrink: 0 }}>{label}</span>
                <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(30,58,138,0.2)" }}>
                  <div className="h-full rounded-full" style={{ width: `${val}%`, background: getBarColor(val as number) }} />
                </div>
                <span style={{ color: "#475569", fontSize: "9px", fontFamily: "'JetBrains Mono', monospace", width: "26px" }}>{val}%</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function LiveMonitoringModule() {
  const [gridSize, setGridSize] = useState<"2x2" | "3x3" | "4x4">("3x3");
  const [filterStatus, setFilterStatus] = useState("all");
  const [fullscreenCam, setFullscreenCam] = useState<string | null>(null);

  const filtered = CAMERAS.filter((c) => filterStatus === "all" || c.status === filterStatus);

  const cols: Record<string, string> = {
    "2x2": "grid-cols-2",
    "3x3": "grid-cols-2 lg:grid-cols-3",
    "4x4": "grid-cols-2 lg:grid-cols-4",
  };

  const fsCamera = CAMERAS.find((c) => c.id === fullscreenCam);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="px-4 py-3 flex-shrink-0 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border)", background: "var(--card)" }}>
        <div>
          <h1 className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>Live Monitoring</h1>
          <p style={{ color: "#64748b", fontSize: "10px" }}>
            <span style={{ color: "#10b981" }}>{CAMERAS.filter((c) => c.status === "online").length} online</span>
            {" · "}
            <span style={{ color: "#ef4444" }}>{CAMERAS.filter((c) => c.status === "offline").length} offline</span>
            {" · "}
            <span style={{ color: "#f59e0b" }}>{CAMERAS.filter((c) => c.status === "maintenance").length} maintenance</span>
          </p>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Status filter */}
          {["all", "online", "offline"].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className="px-2.5 py-1 rounded-lg transition-all capitalize"
              style={{
                background: filterStatus === s ? "rgba(29,126,232,0.15)" : "transparent",
                color: filterStatus === s ? "#60a5fa" : "#475569",
                border: `1px solid ${filterStatus === s ? "rgba(29,126,232,0.25)" : "transparent"}`,
                fontSize: "11px", cursor: "pointer",
              }}
            >
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}

          <div className="w-px h-5 mx-1" style={{ background: "var(--border)" }} />

          {/* Grid size */}
          {(["2x2", "3x3", "4x4"] as const).map((g) => (
            <button
              key={g}
              onClick={() => setGridSize(g)}
              className="px-2.5 py-1 rounded-lg transition-all"
              style={{
                background: gridSize === g ? "rgba(29,126,232,0.15)" : "transparent",
                color: gridSize === g ? "#60a5fa" : "#475569",
                border: `1px solid ${gridSize === g ? "rgba(29,126,232,0.25)" : "transparent"}`,
                fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", cursor: "pointer",
              }}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Summary stats */}
        <div className="hidden lg:flex items-center gap-4 ml-2 pl-3" style={{ borderLeft: "1px solid var(--border)" }}>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" style={{ color: "#10b981" }} />
            <span style={{ color: "#10b981", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>
              {CAMERAS.reduce((a, c) => a + c.persons, 0)} persons
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" style={{ color: "#ef4444" }} />
            <span style={{ color: "#ef4444", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>
              {CAMERAS.reduce((a, c) => a + c.alerts, 0)} alerts
            </span>
          </div>
        </div>
      </div>

      {/* Camera grid */}
      <div className="flex-1 overflow-y-auto p-3" style={{ scrollbarWidth: "thin" }}>
        <div className={`grid ${cols[gridSize]} gap-3`}>
          {filtered.map((cam) => (
            <CameraCard key={cam.id} cam={cam} onFullscreen={() => setFullscreenCam(cam.id)} />
          ))}
        </div>
      </div>

      {/* Fullscreen modal */}
      {fsCamera && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.9)" }}>
          <div className="w-full max-w-4xl rounded-xl overflow-hidden border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--border)" }}>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full" style={{ background: "#10b981", boxShadow: "0 0 6px #10b981" }} />
                <span className="text-white" style={{ fontSize: "14px", fontWeight: 500 }}>{fsCamera.name}</span>
                <span style={{ color: "#475569", fontSize: "12px" }}>{fsCamera.id} · {fsCamera.location}</span>
              </div>
              <button onClick={() => setFullscreenCam(null)} style={{ color: "#475569", cursor: "pointer" }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div
              className="flex items-center justify-center relative"
              style={{ height: "400px", background: "#050810" }}
            >
              <div className="text-center">
                <div
                  className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ background: "rgba(29,126,232,0.1)", border: "2px solid rgba(29,126,232,0.3)" }}
                >
                  <Camera className="w-10 h-10" style={{ color: "#1d7ee8" }} />
                </div>
                <p style={{ color: "#475569", fontSize: "13px" }}>Live feed — {fsCamera.name}</p>
                <p style={{ color: "#334155", fontSize: "11px", marginTop: "4px" }}>
                  {fsCamera.persons} persons · {fsCamera.detections} detections today
                </p>
              </div>
              <div className="absolute top-4 right-4 space-y-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {[["BRIGHTNESS", fsCamera.brightness + "%"], ["SHARPNESS", fsCamera.sharpness + "%"], ["HEALTH", fsCamera.health + "%"]].map(([k, v]) => (
                  <div key={k} className="flex items-center gap-2 justify-end">
                    <span style={{ color: "#334155", fontSize: "10px" }}>{k}</span>
                    <span style={{ color: "#10b981", fontSize: "10px" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2 p-4" style={{ borderTop: "1px solid var(--border)" }}>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>
                <Camera className="w-3.5 h-3.5" /> Screenshot
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>
                <RotateCcw className="w-3.5 h-3.5" /> Restart Feed
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg ml-auto" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>
                <ZoomIn className="w-3.5 h-3.5" /> Zoom Controls
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
