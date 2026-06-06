import { useState } from "react";
import {
  BarChart3, Download, Calendar, Filter, TrendingUp, Users,
  Camera, AlertTriangle, ScanFace, FileText, RefreshCw
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from "recharts";

const weeklyData = [
  { day: "Mon", detections: 1842, alerts: 12, incidents: 3 },
  { day: "Tue", detections: 2156, alerts: 9, incidents: 2 },
  { day: "Wed", detections: 1987, alerts: 15, incidents: 4 },
  { day: "Thu", detections: 2341, alerts: 11, incidents: 2 },
  { day: "Fri", detections: 2678, alerts: 18, incidents: 5 },
  { day: "Sat", detections: 1204, alerts: 6, incidents: 1 },
  { day: "Sun", detections: 743, alerts: 3, incidents: 0 },
];

const hourlyPattern = [
  { hour: "06:00", avg: 45 }, { hour: "08:00", avg: 320 }, { hour: "10:00", avg: 580 },
  { hour: "12:00", avg: 720 }, { hour: "14:00", avg: 690 }, { hour: "16:00", avg: 640 },
  { hour: "18:00", avg: 290 }, { hour: "20:00", avg: 95 }, { hour: "22:00", avg: 28 },
];

const alertTypeData = [
  { name: "Unknown Person", value: 42, color: "#ef4444" },
  { name: "Restricted Zone", value: 28, color: "#ea580c" },
  { name: "Face Match Fail", value: 19, color: "#f59e0b" },
  { name: "Camera Offline", value: 8, color: "#3b82f6" },
  { name: "Tampering", value: 3, color: "#8b5cf6" },
];

const cameraPerf = [
  { camera: "CAM-01", detections: 4821, uptime: 99.8, alerts: 14 },
  { camera: "CAM-09", detections: 4214, uptime: 99.9, alerts: 8 },
  { camera: "CAM-05", detections: 3187, uptime: 94.2, alerts: 22 },
  { camera: "CAM-04", detections: 2934, uptime: 99.7, alerts: 6 },
  { camera: "CAM-08", detections: 2456, uptime: 98.1, alerts: 18 },
];

const CUSTOM_TOOLTIP = {
  contentStyle: { background: "#0f1629", border: "1px solid rgba(30,58,138,0.3)", borderRadius: "8px", fontSize: "11px", color: "#e2e8f0" },
  cursor: { fill: "rgba(29,126,232,0.06)" },
};

export function ReportsModule() {
  const [reportType, setReportType] = useState("weekly");
  const [dateRange, setDateRange] = useState("last7days");

  return (
    <div className="h-full overflow-y-auto p-4" style={{ scrollbarWidth: "thin" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>Reports & Analytics</h1>
          <p style={{ color: "#64748b", fontSize: "11px" }}>System performance and security analytics</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-1.5 rounded-lg outline-none"
            style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", border: "1px solid var(--border)" }}
          >
            <option value="today">Today</option>
            <option value="last7days">Last 7 Days</option>
            <option value="last30days">Last 30 Days</option>
            <option value="last3months">Last 3 Months</option>
          </select>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer", border: "1px solid var(--border)" }}>
            <Download className="w-3.5 h-3.5" /> Export PDF
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "rgba(29,126,232,0.15)", color: "#60a5fa", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(29,126,232,0.25)" }}>
            <Download className="w-3.5 h-3.5" /> Export Excel
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Detections", value: "14,951", change: "+12.3%", icon: ScanFace, color: "#3b82f6", positive: true },
          { label: "Unique Persons", value: "1,847", change: "+42", icon: Users, color: "#10b981", positive: true },
          { label: "Total Alerts", value: "73", change: "+8", icon: AlertTriangle, color: "#ef4444", positive: false },
          { label: "Avg Camera Uptime", value: "98.3%", change: "-0.4%", icon: Camera, color: "#8b5cf6", positive: false },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: kpi.color + "15" }}>
                  <Icon className="w-4 h-4" style={{ color: kpi.color }} />
                </div>
                <span className="px-1.5 py-0.5 rounded" style={{ background: kpi.positive ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)", color: kpi.positive ? "#10b981" : "#ef4444", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>
                  {kpi.change}
                </span>
              </div>
              <div style={{ color: "#e2e8f0", fontSize: "22px", fontWeight: 600, lineHeight: 1.1 }}>{kpi.value}</div>
              <div style={{ color: "#64748b", fontSize: "11px", marginTop: "2px" }}>{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-5">
        {/* Weekly detections */}
        <div className="lg:col-span-2 p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white" style={{ fontSize: "13px", fontWeight: 500 }}>Weekly Detection & Alert Summary</h3>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,138,0.12)" />
              <XAxis dataKey="day" tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...CUSTOM_TOOLTIP} />
              <Legend wrapperStyle={{ fontSize: "11px", color: "#64748b" }} />
              <Bar dataKey="detections" fill="#1d7ee8" fillOpacity={0.8} radius={[2, 2, 0, 0]} name="Detections" />
              <Bar dataKey="alerts" fill="#ef4444" fillOpacity={0.8} radius={[2, 2, 0, 0]} name="Alerts" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Alert distribution */}
        <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
          <h3 className="text-white mb-4" style={{ fontSize: "13px", fontWeight: 500 }}>Alert Distribution</h3>
          <div className="flex justify-center mb-3">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie data={alertTypeData} cx="50%" cy="50%" innerRadius={28} outerRadius={50} dataKey="value" strokeWidth={0}>
                  {alertTypeData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5">
            {alertTypeData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                  <span style={{ color: "#64748b", fontSize: "10px" }}>{item.name}</span>
                </div>
                <span style={{ color: "#94a3b8", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hourly pattern */}
      <div className="p-4 rounded-xl border mb-5" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
        <h3 className="text-white mb-4" style={{ fontSize: "13px", fontWeight: 500 }}>Average Hourly Detection Pattern</h3>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={hourlyPattern} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,138,0.12)" />
            <XAxis dataKey="hour" tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#334155", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip {...CUSTOM_TOOLTIP} />
            <Line type="monotone" dataKey="avg" stroke="#0ea5e9" strokeWidth={2} dot={false} name="Avg Detections" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Camera performance table */}
      <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white" style={{ fontSize: "13px", fontWeight: 500 }}>Top Cameras by Activity</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Camera", "Detections", "Uptime", "Alerts", "Performance"].map((h) => (
                <th key={h} className="pb-3 text-left" style={{ color: "#475569", fontSize: "10px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cameraPerf.map((cam, i) => (
              <tr key={cam.camera} style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
                <td className="py-3" style={{ color: "#e2e8f0", fontSize: "12px" }}>{cam.camera}</td>
                <td className="py-3" style={{ color: "#94a3b8", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.detections.toLocaleString()}</td>
                <td className="py-3">
                  <span style={{ color: cam.uptime >= 98 ? "#10b981" : "#f59e0b", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>
                    {cam.uptime}%
                  </span>
                </td>
                <td className="py-3" style={{ color: cam.alerts > 15 ? "#ef4444" : "#94a3b8", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>{cam.alerts}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(30,58,138,0.2)", maxWidth: "80px" }}>
                      <div className="h-full rounded-full" style={{ width: `${cam.uptime}%`, background: cam.uptime >= 98 ? "#10b981" : "#f59e0b" }} />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
