import { useState } from "react";
import {
  Users, Shield, Plus, Search, Edit, Trash2, Eye,
  Lock, Unlock, CheckSquare, Square, X, Key
} from "lucide-react";

const USERS = [
  { id: "USR-001", name: "Admin Chen", email: "admin@securevault.bank", role: "Administrator", dept: "Security Operations", status: "active", lastLogin: "2026-06-06 14:30", mfa: true, sessions: 1 },
  { id: "USR-002", name: "James O'Brien", email: "j.obrien@securevault.bank", role: "Supervisor", dept: "Physical Security", status: "active", lastLogin: "2026-06-06 08:15", mfa: true, sessions: 1 },
  { id: "USR-003", name: "Maya Patel", email: "m.patel@securevault.bank", role: "Operator", dept: "Security Operations", status: "active", lastLogin: "2026-06-06 09:00", mfa: true, sessions: 1 },
  { id: "USR-004", name: "Carlos Rivera", email: "c.rivera@securevault.bank", role: "Operator", dept: "Branch Operations", status: "active", lastLogin: "2026-06-05 17:45", mfa: false, sessions: 0 },
  { id: "USR-005", name: "Sandra Lee", email: "s.lee@securevault.bank", role: "Viewer", dept: "Compliance", status: "active", lastLogin: "2026-06-06 10:22", mfa: true, sessions: 1 },
  { id: "USR-006", name: "Robert Fox", email: "r.fox@securevault.bank", role: "Viewer", dept: "IT Audit", status: "inactive", lastLogin: "2026-05-28 14:10", mfa: false, sessions: 0 },
];

const ROLES = [
  { name: "Administrator", color: "#ef4444", users: 1, permissions: ["Full system access", "User management", "System configuration", "All camera access", "All reports", "Audit log", "Role management"] },
  { name: "Supervisor", color: "#ea580c", users: 1, permissions: ["Camera monitoring", "Alert management", "Incident management", "Person management", "Face registration", "View all reports", "Assign operators"] },
  { name: "Operator", color: "#3b82f6", users: 2, permissions: ["Camera monitoring", "Alert acknowledgement", "Incident reporting", "Face verification", "View assigned cameras"] },
  { name: "Viewer", color: "#64748b", users: 2, permissions: ["View dashboards", "View reports (assigned)", "View camera status", "Read-only access"] },
];

const ROLE_COLORS: Record<string, string> = {
  Administrator: "#ef4444",
  Supervisor: "#ea580c",
  Operator: "#3b82f6",
  Viewer: "#64748b",
};

export function UserRoleModule() {
  const [activeTab, setActiveTab] = useState<"users" | "roles">("users");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<typeof USERS[0] | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);

  const filtered = USERS.filter((u) => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>Users & Role Management</h1>
            <p style={{ color: "#64748b", fontSize: "11px" }}>{USERS.filter(u => u.status === "active").length} active users · {ROLES.length} roles defined</p>
          </div>
          <button onClick={() => setShowAddUser(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", color: "white", fontSize: "12px", cursor: "pointer" }}>
            <Plus className="w-3.5 h-3.5" /> Add User
          </button>
        </div>

        <div className="flex gap-2">
          {(["users", "roles"] as const).map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} className="px-4 py-1.5 rounded-lg capitalize transition-all"
              style={{ background: activeTab === t ? "rgba(29,126,232,0.15)" : "transparent", color: activeTab === t ? "#60a5fa" : "#475569", border: `1px solid ${activeTab === t ? "rgba(29,126,232,0.25)" : "transparent"}`, fontSize: "12px", cursor: "pointer" }}>
              {t === "users" ? "Users" : "Roles & Permissions"}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "users" ? (
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="px-4 py-3 flex-shrink-0" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "var(--muted)" }}>
                <Search className="w-3.5 h-3.5" style={{ color: "#475569" }} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="bg-transparent outline-none flex-1" style={{ color: "#e2e8f0", fontSize: "12px" }} />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
              <table className="w-full">
                <thead style={{ position: "sticky", top: 0, background: "var(--card)", zIndex: 1 }}>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    {["User", "Role", "Department", "MFA", "Last Login", "Status", "Actions"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left" style={{ color: "#475569", fontSize: "10px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user) => (
                    <tr key={user.id} className="transition-all cursor-pointer" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }} onClick={() => setSelectedUser(user)} onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(29,126,232,0.04)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: ROLE_COLORS[user.role] + "20", color: ROLE_COLORS[user.role], fontSize: "11px", fontWeight: 600 }}>
                            {user.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                          </div>
                          <div>
                            <div style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: 500 }}>{user.name}</div>
                            <div style={{ color: "#475569", fontSize: "10px" }}>{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-full" style={{ background: ROLE_COLORS[user.role] + "15", color: ROLE_COLORS[user.role], fontSize: "10px" }}>{user.role}</span>
                      </td>
                      <td className="px-4 py-3" style={{ color: "#64748b", fontSize: "11px" }}>{user.dept}</td>
                      <td className="px-4 py-3">
                        {user.mfa ? <CheckSquare className="w-4 h-4" style={{ color: "#10b981" }} /> : <Square className="w-4 h-4" style={{ color: "#334155" }} />}
                      </td>
                      <td className="px-4 py-3" style={{ color: "#64748b", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{user.lastLogin}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-full" style={{ background: user.status === "active" ? "rgba(16,185,129,0.1)" : "rgba(100,116,139,0.1)", color: user.status === "active" ? "#10b981" : "#64748b", fontSize: "10px" }}>{user.status}</span>
                      </td>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-1">
                          {[{ icon: Eye, color: "#3b82f6" }, { icon: Edit, color: "#f59e0b" }, { icon: user.status === "active" ? Lock : Unlock, color: user.status === "active" ? "#ef4444" : "#10b981" }].map(({ icon: Icon, color }, i) => (
                            <button key={i} className="p-1.5 rounded transition-all" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = color)} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                              <Icon className="w-3.5 h-3.5" />
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* User detail */}
          {selectedUser && (
            <div className="w-64 flex-shrink-0 overflow-y-auto" style={{ background: "var(--card)", borderLeft: "1px solid var(--border)", scrollbarWidth: "thin" }}>
              <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--border)" }}>
                <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500 }}>User Details</span>
                <button onClick={() => setSelectedUser(null)} style={{ color: "#475569", cursor: "pointer" }}><X className="w-4 h-4" /></button>
              </div>
              <div className="p-4 space-y-4">
                <div className="text-center">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2" style={{ background: ROLE_COLORS[selectedUser.role] + "20", color: ROLE_COLORS[selectedUser.role], fontSize: "18px", fontWeight: 700 }}>
                    {selectedUser.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                  </div>
                  <h3 className="text-white" style={{ fontSize: "14px", fontWeight: 600 }}>{selectedUser.name}</h3>
                  <span className="px-2 py-0.5 rounded-full" style={{ background: ROLE_COLORS[selectedUser.role] + "15", color: ROLE_COLORS[selectedUser.role], fontSize: "10px" }}>{selectedUser.role}</span>
                </div>
                {[{ label: "User ID", value: selectedUser.id }, { label: "Email", value: selectedUser.email }, { label: "Department", value: selectedUser.dept }, { label: "MFA Enabled", value: selectedUser.mfa ? "Yes" : "No" }, { label: "Last Login", value: selectedUser.lastLogin }, { label: "Active Sessions", value: String(selectedUser.sessions) }].map((item) => (
                  <div key={item.label} className="flex justify-between py-1.5" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
                    <span style={{ color: "#475569", fontSize: "11px" }}>{item.label}</span>
                    <span style={{ color: "#94a3b8", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</span>
                  </div>
                ))}
                <button className="w-full py-2 rounded-lg flex items-center justify-center gap-2" style={{ background: "rgba(29,126,232,0.15)", color: "#60a5fa", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(29,126,232,0.2)" }}>
                  <Key className="w-3.5 h-3.5" /> Reset Password
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4" style={{ scrollbarWidth: "thin" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {ROLES.map((role) => (
              <div key={role.name} className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: role.color + "15" }}>
                      <Shield className="w-4 h-4" style={{ color: role.color }} />
                    </div>
                    <div>
                      <h3 className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}>{role.name}</h3>
                      <span style={{ color: "#475569", fontSize: "11px" }}>{role.users} user{role.users !== 1 ? "s" : ""}</span>
                    </div>
                  </div>
                  <button className="p-1.5 rounded" style={{ color: "#475569", cursor: "pointer" }}><Edit className="w-3.5 h-3.5" /></button>
                </div>
                <div className="space-y-1.5">
                  {role.permissions.map((perm) => (
                    <div key={perm} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: role.color }} />
                      <span style={{ color: "#64748b", fontSize: "11px" }}>{perm}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showAddUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }}>
          <div className="w-full max-w-md rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>Add New User</h2>
              <button onClick={() => setShowAddUser(false)} style={{ color: "#475569", cursor: "pointer" }}><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-3">
              {[{ label: "Full Name", placeholder: "First Last" }, { label: "Email Address", placeholder: "user@securevault.bank" }, { label: "Department", placeholder: "Department name" }].map((f) => (
                <div key={f.label}>
                  <label className="block mb-1.5" style={{ color: "#64748b", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>{f.label}</label>
                  <input placeholder={f.placeholder} className="w-full px-3 py-2 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#e2e8f0", fontSize: "12px", border: "1px solid var(--border)" }} />
                </div>
              ))}
              <div>
                <label className="block mb-1.5" style={{ color: "#64748b", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Role</label>
                <select className="w-full px-3 py-2 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#e2e8f0", fontSize: "12px", border: "1px solid var(--border)" }}>
                  {ROLES.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAddUser(false)} className="flex-1 py-2 rounded-lg" style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => setShowAddUser(false)} className="flex-1 py-2 rounded-lg" style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", color: "white", fontSize: "12px", cursor: "pointer" }}>Create User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
