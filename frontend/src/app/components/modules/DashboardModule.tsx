import { useState } from "react";
import {
  Users, Camera, ScanFace, AlertTriangle, Activity, TrendingUp,
  TrendingDown, Zap, CheckCircle, Clock, Eye, Shield, Server,
  Monitor, ChevronRight, BarChart2, ArrowUpRight
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

interface DashboardModuleProps {
  onNavigate: (module: string) => void;
}

const detectionData = [
  { time: "00:00", detections: 12, alerts: 1 },
  { time: "02:00", detections: 8, alerts: 0 },
  { time: "04:00", detections: 5, alerts: 0 },
  { time: "06:00", detections: 22, alerts: 2 },
  { time: "08:00", detections: 87, alerts: 4 },
  { time: "10:00", detections: 134, alerts: 6 },
  { time: "12:00", detections: 158, alerts: 8 },
  { time: "14:00", detections: 142, alerts: 5 },
  { time: "16:00", detections: 167, alerts: 7 },
  { time: "18:00", detections: 98, alerts: 3 },
  { time: "20:00", detections: 54, alerts: 2 },
  { time: "22:00", detections: 31, alerts: 1 },
];

const cameraHealthData = [
  { name: "Online", value: 24, color: "#10b981" },
  { name: "Offline", value: 2, color: "#ef4444" },
  { name: "Maintenance", value: 1, color: "#f59e0b" },
];

const alertsByType = [
  { type: "Unknown Person", count: 18, color: "#ef4444" },
  { type: "Restricted Zone", count: 12, color: "#ea580c" },
  { type: "Face Match Fail", count: 9, color: "#f59e0b" },
  { type: "Camera Offline", count: 5, color: "#3b82f6" },
  { type: "System Alert", count: 3, color: "#8b5cf6" },
];

const recentActivities = [
  { icon: ScanFace, color: "#10b981", msg: "Face verified: Sarah Chen — Vault Level 3", time: "1m ago", type: "success" },
  { icon: AlertTriangle, color: "#ef4444", msg: "Unknown person detected — ATM Zone B, CAM-12", time: "2m ago", type: "critical" },
  { icon: Camera, color: "#f59e0b", msg: "CAM-07 connectivity restored after 4m offline", time: "6m ago", type: "warning" },
  { icon: Users, color: "#3b82f6", msg: "New person registered: Marcus Johnson, IT Dept", time: "12m ago", type: "info" },
  { icon: Shield, color: "#ef4444", msg: "Access denied: Blacklisted face — Branch Entry", time: "18m ago", type: "critical" },
  { icon: Activity, color: "#10b981", msg: "System health check passed — All services nominal", time: "30m ago", type: "success" },
  { icon: Zap, color: "#ea580c", msg: "Incident #INC-2847 escalated to Supervisor", time: "45m ago", type: "high" },
  { icon: ScanFace, color: "#3b82f6", msg: "Face enrollment completed: Ahmed Al-Hassan", time: "1h ago", type: "info" },
];

const StatCard = ({
  title, value, sub, icon: Icon, color, trend, trendVal, onClick
}: {
  title: string; value: string; sub: string; icon: any; color: string;
  trend?: "up" | "down"; trendVal?: string; onClick?: () => void;
}) => (
  <div
    className="p-4 rounded-xl border cursor-pointer transition-all group"
    style={{ background: "var(--card)", borderColor: "var(--border)" }}
    onClick={onClick}
    onMouseEnter={(e) => { (e.currentTarget.style.borderColor = color + "40"); (e.currentTarget.style.background = "var(--surface-2)"); }}
    onMouseLeave={(e) => { (e.currentTarget.style.borderColor = "var(--border)"); (e.currentTarget.style.background = "var(--card)"); }}
  >
    <div className="flex items-start justify-between mb-3">
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: color + "15" }}
      >
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      {trend && trendVal && (
        <div
          className="flex items-center gap-1 px-1.5 py-0.5 rounded"
          style={{ background: trend === "up" ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)" }}
        >
          {trend === "up" ? (
            <TrendingUp className="w-3 h-3" style={{ color: "#10b981" }} />
          ) : (
            <TrendingDown className="w-3 h-3" style={{ color: "#ef4444" }} />
          )}
          <span style={{ color: trend === "up" ? "#10b981" : "#ef4444", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>
            {trendVal}
          </span>
        </div>
      )}
    </div>
    <div style={{ color: "#e2e8f0", fontSize: "22px", fontWeight: 600, lineHeight: 1.1 }}>{value}</div>
    <div style={{ color: "#94a3b8", fontSize: "12px", marginTop: "2px" }}>{title}</div>
    <div style={{ color: "#475569", fontSize: "11px", marginTop: "4px" }}>{sub}</div>
  </div>
);

export function DashboardModule({ onNavigate }: DashboardModuleProps) {
  const [timeRange, setTimeRange] = useState("24h");

  return (
    <div className="h-full overflow-y-auto p-4" style={{ scrollbarWidth: "thin" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-white" style={{ fontSize: "18px", fontWeight: 600 }}>System Overview</h1>
          <p style={{ color: "#64748b", fontSize: "12px" }}>
            Saturday, June 6, 2026 · Last updated:{" "}
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>14:32:07</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          {["1h", "6h", "24h", "7d"].map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className="px-3 py-1 rounded-lg transition-all"
              style={{
                background: timeRange === r ? "rgba(29,126,232,0.2)" : "transparent",
                color: timeRange === r ? "#60a5fa" : "#475569",
                border: `1px solid ${timeRange === r ? "rgba(29,126,232,0.3)" : "transparent"}`,
                fontSize: "11px",
                fontFamily: "'JetBrains Mono', monospace",
                cursor: "pointer",
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <StatCard title="Registered Persons" value="1,847" sub="42 enrolled this week" icon={Users} color="#3b82f6" trend="up" trendVal="+12%" onClick={() => onNavigate("persons")} />
        <StatCard title="Active Cameras" value="24/27" sub="2 offline · 1 maintenance" icon={Camera} color="#10b981" trend="down" trendVal="-3" onClick={() => onNavigate("cameras")} />
        <StatCard title="Detections Today" value="2,341" sub="158 in last hour" icon={ScanFace} color="#0ea5e9" trend="up" trendVal="+8%" onClick={() => onNavigate("live-monitoring")} />
        <StatCard title="Active Alerts" value="7" sub="3 critical · 4 high" icon={AlertTriangle} color="#ef4444" trend="up" trendVal="+2" onClick={() => onNavigate("alerts")} />
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <StatCard title="Open Incidents" value="12" sub="3 under investigation" icon={Zap} color="#ea580c" onClick={() => onNavigate("incidents")} />
        <StatCard title="System Health" value="98.4%" sub="99.97% uptime this month" icon={Activity} color="#10b981" trend="up" trendVal="+0.2%" />
        <StatCard title="Face Recognitions" value="8,932" sub="97.1% accuracy rate" icon={Shield} color="#8b5cf6" trend="up" trendVal="+1.2%" />
        <StatCard title="Processing Load" value="42%" sub="CPU 38% · GPU 54%" icon={Server} color="#f59e0b" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
        {/* Detection timeline */}
        <div className="lg:col-span-2 p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white" style={{ fontSize: "13px", fontWeight: 500 }}>Detection & Alert Timeline</h3>
              <p style={{ color: "#475569", fontSize: "11px" }}>Face detections vs alerts — today</p>
            </div>
            <BarChart2 className="w-4 h-4" style={{ color: "#334155" }} />
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={detectionData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="detGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1d7ee8" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#1d7ee8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="alGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,138,0.15)" />
              <XAxis dataKey="time" tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#0f1629", border: "1px solid rgba(30,58,138,0.3)", borderRadius: "8px", fontSize: "11px", color: "#e2e8f0" }}
                cursor={{ stroke: "rgba(29,126,232,0.3)" }}
              />
              <Area type="monotone" dataKey="detections" stroke="#1d7ee8" fill="url(#detGrad)" strokeWidth={1.5} name="Detections" />
              <Area type="monotone" dataKey="alerts" stroke="#ef4444" fill="url(#alGrad)" strokeWidth={1.5} name="Alerts" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Camera health */}
        <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <h3 className="text-white mb-1" style={{ fontSize: "13px", fontWeight: 500 }}>Camera Health</h3>
          <p style={{ color: "#475569", fontSize: "11px", marginBottom: "16px" }}>27 cameras total</p>
          <div className="flex items-center justify-center mb-4">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie data={cameraHealthData} cx="50%" cy="50%" innerRadius={34} outerRadius={52} dataKey="value" strokeWidth={0}>
                  {cameraHealthData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {cameraHealthData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                  <span style={{ color: "#94a3b8", fontSize: "11px" }}>{item.name}</span>
                </div>
                <span style={{ color: "#e2e8f0", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent activity */}
        <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white" style={{ fontSize: "13px", fontWeight: 500 }}>Recent Activity</h3>
            <button
              className="flex items-center gap-1 transition-all"
              style={{ color: "#1d7ee8", fontSize: "11px", cursor: "pointer" }}
              onClick={() => onNavigate("audit-log")}
            >
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivities.map((act, i) => {
              const Icon = act.icon;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: act.color + "15" }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: act.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ color: "#cbd5e1", fontSize: "11px", lineHeight: 1.4 }}>{act.msg}</p>
                    <p style={{ color: "#475569", fontSize: "10px", marginTop: "1px", fontFamily: "'JetBrains Mono', monospace" }}>{act.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Alerts by type & quick actions */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white" style={{ fontSize: "13px", fontWeight: 500 }}>Alerts by Type</h3>
              <button
                className="flex items-center gap-1"
                style={{ color: "#1d7ee8", fontSize: "11px", cursor: "pointer" }}
                onClick={() => onNavigate("alerts")}
              >
                View all <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-2">
              {alertsByType.map((a) => (
                <div key={a.type} className="flex items-center gap-3">
                  <span style={{ color: "#64748b", fontSize: "11px", width: "120px", flexShrink: 0 }}>{a.type}</span>
                  <div className="flex-1 rounded-full overflow-hidden" style={{ background: "rgba(30,58,138,0.2)", height: "4px" }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${(a.count / 18) * 100}%`, background: a.color }}
                    />
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", width: "24px", textAlign: "right" }}>
                    {a.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <h3 className="text-white mb-3" style={{ fontSize: "13px", fontWeight: 500 }}>Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Add Person", icon: Users, color: "#3b82f6", module: "persons" },
                { label: "Register Face", icon: ScanFace, color: "#10b981", module: "face-registration" },
                { label: "Live View", icon: Monitor, color: "#0ea5e9", module: "live-monitoring" },
                { label: "Add Camera", icon: Camera, color: "#8b5cf6", module: "cameras" },
                { label: "View Alerts", icon: AlertTriangle, color: "#ef4444", module: "alerts" },
                { label: "Reports", icon: BarChart2, color: "#f59e0b", module: "reports" },
              ].map((qa) => {
                const Icon = qa.icon;
                return (
                  <button
                    key={qa.label}
                    onClick={() => onNavigate(qa.module)}
                    className="flex items-center gap-2 p-2.5 rounded-lg border transition-all"
                    style={{ background: "var(--muted)", borderColor: "var(--border)", cursor: "pointer" }}
                    onMouseEnter={(e) => { (e.currentTarget.style.borderColor = qa.color + "40"); }}
                    onMouseLeave={(e) => { (e.currentTarget.style.borderColor = "var(--border)"); }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: qa.color }} />
                    <span style={{ color: "#94a3b8", fontSize: "11px" }}>{qa.label}</span>
                    <ArrowUpRight className="w-3 h-3 ml-auto" style={{ color: "#334155" }} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
