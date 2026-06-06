import { useState } from "react";
import {
  LayoutDashboard, Users, Camera, ScanFace, Monitor, AlertTriangle,
  FileText, BarChart3, Settings, ClipboardList, LogOut, Bell,
  ChevronLeft, ChevronRight, Shield, Search, Menu, X,
  UserCog, Wifi, WifiOff, Zap
} from "lucide-react";
import { DashboardModule } from "./modules/DashboardModule";
import { PersonManagementModule } from "./modules/PersonManagementModule";
import { FaceRegistrationModule } from "./modules/FaceRegistrationModule";
import { LiveMonitoringModule } from "./modules/LiveMonitoringModule";
import { CameraManagementModule } from "./modules/CameraManagementModule";
import { AlertCenterModule } from "./modules/AlertCenterModule";
import { IncidentManagementModule } from "./modules/IncidentManagementModule";
import { ReportsModule } from "./modules/ReportsModule";
import { UserRoleModule } from "./modules/UserRoleModule";
import { SettingsModule } from "./modules/SettingsModule";
import { AuditLogModule } from "./modules/AuditLogModule";

interface User {
  name: string;
  role: string;
  email: string;
}

interface AppShellProps {
  user: User;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, group: "main" },
  { id: "live-monitoring", label: "Live Monitoring", icon: Monitor, group: "main", badge: "LIVE" },
  { id: "alerts", label: "Alert Center", icon: AlertTriangle, group: "main", badgeCount: 7 },
  { id: "incidents", label: "Incidents", icon: Zap, group: "operations" },
  { id: "persons", label: "Person Management", icon: Users, group: "operations" },
  { id: "face-registration", label: "Face Registration", icon: ScanFace, group: "operations" },
  { id: "cameras", label: "Camera Management", icon: Camera, group: "operations" },
  { id: "reports", label: "Reports", icon: BarChart3, group: "analytics" },
  { id: "audit-log", label: "Audit Log", icon: ClipboardList, group: "analytics" },
  { id: "users", label: "Users & Roles", icon: UserCog, group: "admin" },
  { id: "settings", label: "Settings", icon: Settings, group: "admin" },
];

const GROUP_LABELS: Record<string, string> = {
  main: "OVERVIEW",
  operations: "OPERATIONS",
  analytics: "ANALYTICS",
  admin: "ADMINISTRATION",
};

export function AppShell({ user, onLogout }: AppShellProps) {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  const currentItem = NAV_ITEMS.find((i) => i.id === activeModule);
  const groups = ["main", "operations", "analytics", "admin"];

  function renderModule() {
    switch (activeModule) {
      case "dashboard": return <DashboardModule onNavigate={setActiveModule} />;
      case "persons": return <PersonManagementModule />;
      case "face-registration": return <FaceRegistrationModule />;
      case "live-monitoring": return <LiveMonitoringModule />;
      case "cameras": return <CameraManagementModule />;
      case "alerts": return <AlertCenterModule />;
      case "incidents": return <IncidentManagementModule />;
      case "reports": return <ReportsModule />;
      case "users": return <UserRoleModule />;
      case "settings": return <SettingsModule />;
      case "audit-log": return <AuditLogModule />;
      default: return <DashboardModule onNavigate={setActiveModule} />;
    }
  }

  const Sidebar = () => (
    <aside
      className="flex flex-col h-full transition-all duration-300"
      style={{
        width: collapsed ? "64px" : "220px",
        background: "var(--sidebar)",
        borderRight: "1px solid var(--sidebar-border)",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-4 py-4"
        style={{ borderBottom: "1px solid var(--sidebar-border)", minHeight: "56px" }}
      >
        <div
          className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", boxShadow: "0 0 12px rgba(29,126,232,0.4)" }}
        >
          <Shield className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 600, lineHeight: 1.2 }}>SecureVault AI</div>
            <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em" }}>
              v4.2.1
            </div>
          </div>
        )}
      </div>

      {/* System status bar */}
      {!collapsed && (
        <div
          className="mx-3 my-2 px-3 py-2 rounded-lg flex items-center gap-2"
          style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}
        >
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#10b981", boxShadow: "0 0 4px #10b981" }} />
          <span style={{ color: "#10b981", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em" }}>
            ALL SYSTEMS OPERATIONAL
          </span>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-4">
        {groups.map((group) => {
          const items = NAV_ITEMS.filter((i) => i.group === group);
          return (
            <div key={group}>
              {!collapsed && (
                <div
                  className="px-2 mb-1"
                  style={{ color: "#1e3a5f", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}
                >
                  {GROUP_LABELS[group]}
                </div>
              )}
              {items.map((item) => {
                const Icon = item.icon;
                const active = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveModule(item.id); setMobileMenuOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg transition-all mb-0.5 relative"
                    style={{
                      background: active ? "rgba(29,126,232,0.15)" : "transparent",
                      color: active ? "#60a5fa" : "#64748b",
                      border: active ? "1px solid rgba(29,126,232,0.25)" : "1px solid transparent",
                      cursor: "pointer",
                      justifyContent: collapsed ? "center" : "flex-start",
                    }}
                    onMouseEnter={(e) => { if (!active) (e.currentTarget.style.background = "rgba(255,255,255,0.04)"); }}
                    onMouseLeave={(e) => { if (!active) (e.currentTarget.style.background = "transparent"); }}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {!collapsed && (
                      <>
                        <span style={{ fontSize: "12px", fontWeight: active ? 500 : 400 }}>{item.label}</span>
                        {item.badge && (
                          <span
                            className="ml-auto text-xs px-1.5 py-0.5 rounded"
                            style={{ background: "rgba(16,185,129,0.15)", color: "#10b981", fontSize: "9px", fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {item.badge}
                          </span>
                        )}
                        {item.badgeCount && (
                          <span
                            className="ml-auto text-xs px-1.5 py-0.5 rounded-full"
                            style={{ background: "#ef4444", color: "white", fontSize: "9px", minWidth: "18px", textAlign: "center" }}
                          >
                            {item.badgeCount}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Collapse btn */}
      <div className="p-2" style={{ borderTop: "1px solid var(--sidebar-border)" }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-lg transition-all"
          style={{ color: "#334155", cursor: "pointer" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--background)" }}>
      {/* Desktop sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10" style={{ width: "220px" }}>
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
          style={{
            background: "var(--card)",
            borderBottom: "1px solid var(--border)",
            minHeight: "56px",
          }}
        >
          <button
            className="md:hidden p-1.5 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: "#64748b", cursor: "pointer" }}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 flex-1">
            <span style={{ color: "#334155", fontSize: "12px" }}>SecureVault</span>
            <span style={{ color: "#1e3a5f" }}>/</span>
            <span style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: 500 }}>{currentItem?.label}</span>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)", width: "200px" }}>
            <Search className="w-3.5 h-3.5" style={{ color: "#475569" }} />
            <input
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Quick search..."
              className="bg-transparent outline-none flex-1"
              style={{ color: "#94a3b8", fontSize: "12px" }}
            />
          </div>

          {/* Status indicators */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5" style={{ color: "#10b981" }} />
              <span style={{ color: "#10b981", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>24 Online</span>
            </div>
            <div className="flex items-center gap-1.5">
              <WifiOff className="w-3.5 h-3.5" style={{ color: "#ef4444" }} />
              <span style={{ color: "#ef4444", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>2 Offline</span>
            </div>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              className="relative p-2 rounded-lg transition-all"
              onClick={() => setNotifOpen(!notifOpen)}
              style={{ color: "#64748b", cursor: "pointer" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <Bell className="w-4 h-4" />
              <span
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                style={{ background: "#ef4444", boxShadow: "0 0 4px #ef4444" }}
              />
            </button>

            {notifOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-80 rounded-xl shadow-2xl z-50"
                style={{ background: "var(--card)", border: "1px solid var(--border)" }}
              >
                <div className="p-3" style={{ borderBottom: "1px solid var(--border)" }}>
                  <div className="flex items-center justify-between">
                    <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500 }}>Notifications</span>
                    <span
                      className="px-1.5 py-0.5 rounded-full text-xs"
                      style={{ background: "#ef4444", color: "white", fontSize: "10px" }}
                    >
                      7
                    </span>
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {[
                    { type: "critical", msg: "Unknown person detected — ATM Zone B", time: "2m ago" },
                    { type: "high", msg: "Camera CAM-07 offline — Branch Entry", time: "8m ago" },
                    { type: "medium", msg: "Face match failed 3 times — Vault Area", time: "15m ago" },
                    { type: "low", msg: "Daily report generated successfully", time: "1h ago" },
                    { type: "low", msg: "System backup completed", time: "2h ago" },
                  ].map((n, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-3 transition-all cursor-pointer"
                      style={{ borderBottom: "1px solid rgba(30,58,138,0.1)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{
                          background:
                            n.type === "critical" ? "#ef4444" : n.type === "high" ? "#ea580c" : n.type === "medium" ? "#f59e0b" : "#3b82f6",
                          boxShadow: n.type === "critical" ? "0 0 4px #ef4444" : "none",
                        }}
                      />
                      <div>
                        <p style={{ color: "#cbd5e1", fontSize: "12px" }}>{n.msg}</p>
                        <p style={{ color: "#475569", fontSize: "11px" }}>{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2">
                  <button
                    className="w-full py-1.5 rounded-lg text-center transition-all"
                    style={{ color: "#1d7ee8", fontSize: "12px", cursor: "pointer" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(29,126,232,0.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    onClick={() => { setActiveModule("alerts"); setNotifOpen(false); }}
                  >
                    View all alerts
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User */}
          <div className="flex items-center gap-2 pl-2" style={{ borderLeft: "1px solid var(--border)" }}>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", fontSize: "11px", color: "white", fontWeight: 600 }}
            >
              {user.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
            </div>
            <div className="hidden md:block">
              <div style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: 500 }}>{user.name}</div>
              <div style={{ color: "#475569", fontSize: "10px" }}>{user.role}</div>
            </div>
            <button
              className="ml-1 p-1.5 rounded-lg transition-all"
              onClick={onLogout}
              title="Sign out"
              style={{ color: "#475569", cursor: "pointer" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#ef4444")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Module content */}
        <main className="flex-1 overflow-hidden" onClick={() => notifOpen && setNotifOpen(false)}>
          {renderModule()}
        </main>
      </div>
    </div>
  );
}
