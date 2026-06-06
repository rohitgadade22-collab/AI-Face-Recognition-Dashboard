import { useState } from "react";
import {
  Search, Plus, Filter, Download, Edit, Eye, UserX, UserCheck,
  ChevronLeft, ChevronRight, X, ScanFace, Phone, Mail,
  Building, Calendar, Shield, Trash2
} from "lucide-react";

const PERSONS = [
  { id: "P001", name: "Sarah Chen", dept: "Executive Management", role: "Chief Financial Officer", email: "s.chen@securevault.bank", phone: "+1-555-0101", status: "active", enrolled: true, enrolledFaces: 5, registeredDate: "2024-01-15", lastSeen: "2 mins ago", accessLevel: "Level 5 — All Zones", location: "HQ — Floor 12", img: "SC" },
  { id: "P002", name: "Marcus Johnson", dept: "Information Technology", role: "Senior Security Engineer", email: "m.johnson@securevault.bank", phone: "+1-555-0102", status: "active", enrolled: true, enrolledFaces: 5, registeredDate: "2024-02-20", lastSeen: "1h ago", accessLevel: "Level 4 — IT Zones", location: "HQ — Floor 8", img: "MJ" },
  { id: "P003", name: "Ahmed Al-Hassan", dept: "Vault Operations", role: "Vault Manager", email: "a.alhassan@securevault.bank", phone: "+1-555-0103", status: "active", enrolled: true, enrolledFaces: 5, registeredDate: "2024-01-08", lastSeen: "30 mins ago", accessLevel: "Level 5 — Vault", location: "Branch A — Vault", img: "AA" },
  { id: "P004", name: "Elena Rodriguez", dept: "Customer Service", role: "Branch Manager", email: "e.rodriguez@securevault.bank", phone: "+1-555-0104", status: "active", enrolled: true, enrolledFaces: 4, registeredDate: "2024-03-10", lastSeen: "3h ago", accessLevel: "Level 3 — Branch", location: "Branch B", img: "ER" },
  { id: "P005", name: "David Kim", dept: "Risk & Compliance", role: "Compliance Officer", email: "d.kim@securevault.bank", phone: "+1-555-0105", status: "active", enrolled: false, enrolledFaces: 0, registeredDate: "2024-05-02", lastSeen: "Never", accessLevel: "Level 2 — Office", location: "HQ — Floor 6", img: "DK" },
  { id: "P006", name: "Priya Sharma", dept: "Human Resources", role: "HR Director", email: "p.sharma@securevault.bank", phone: "+1-555-0106", status: "inactive", enrolled: true, enrolledFaces: 3, registeredDate: "2023-11-14", lastSeen: "2 days ago", accessLevel: "Level 2 — HR", location: "HQ — Floor 4", img: "PS" },
  { id: "P007", name: "James O'Brien", dept: "Physical Security", role: "Security Supervisor", email: "j.obrien@securevault.bank", phone: "+1-555-0107", status: "active", enrolled: true, enrolledFaces: 5, registeredDate: "2023-09-22", lastSeen: "10 mins ago", accessLevel: "Level 4 — Security", location: "HQ — Control Room", img: "JO" },
  { id: "P008", name: "Fatima Al-Rashid", dept: "Legal", role: "General Counsel", email: "f.alrashid@securevault.bank", phone: "+1-555-0108", status: "active", enrolled: true, enrolledFaces: 5, registeredDate: "2024-01-30", lastSeen: "5h ago", accessLevel: "Level 3 — Legal", location: "HQ — Floor 10", img: "FA" },
  { id: "P009", name: "Thomas Weber", dept: "Facilities", role: "Facilities Manager", email: "t.weber@securevault.bank", phone: "+1-555-0109", status: "suspended", enrolled: true, enrolledFaces: 2, registeredDate: "2023-07-18", lastSeen: "1 week ago", accessLevel: "Suspended", location: "HQ — Basement", img: "TW" },
  { id: "P010", name: "Yuki Tanaka", dept: "Digital Banking", role: "Product Manager", email: "y.tanaka@securevault.bank", phone: "+1-555-0110", status: "active", enrolled: false, enrolledFaces: 0, registeredDate: "2024-06-01", lastSeen: "Never", accessLevel: "Level 2 — Office", location: "HQ — Floor 7", img: "YT" },
];

const COLORS: Record<string, string> = {
  SC: "#3b82f6", MJ: "#10b981", AA: "#f59e0b", ER: "#8b5cf6",
  DK: "#0ea5e9", PS: "#ec4899", JO: "#ef4444", FA: "#14b8a6",
  TW: "#64748b", YT: "#a78bfa",
};

function StatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { bg: string; color: string; label: string }> = {
    active: { bg: "rgba(16,185,129,0.12)", color: "#10b981", label: "Active" },
    inactive: { bg: "rgba(100,116,139,0.12)", color: "#64748b", label: "Inactive" },
    suspended: { bg: "rgba(239,68,68,0.12)", color: "#ef4444", label: "Suspended" },
  };
  const c = cfg[status] || cfg.inactive;
  return (
    <span className="px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.color, fontSize: "10px", fontWeight: 500 }}>
      {c.label}
    </span>
  );
}

export function PersonManagementModule() {
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedPerson, setSelectedPerson] = useState<typeof PERSONS[0] | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = PERSONS.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.email.toLowerCase().includes(search.toLowerCase()) || p.dept.toLowerCase().includes(search.toLowerCase());
    const matchDept = selectedDept === "all" || p.dept === selectedDept;
    const matchStatus = selectedStatus === "all" || p.status === selectedStatus;
    return matchSearch && matchDept && matchStatus;
  });

  const paged = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);
  const depts = Array.from(new Set(PERSONS.map((p) => p.dept)));

  return (
    <div className="h-full flex overflow-hidden">
      {/* Main list */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>Person Management</h1>
              <p style={{ color: "#64748b", fontSize: "11px" }}>{PERSONS.length} registered persons · {PERSONS.filter((p) => p.status === "active").length} active</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all"
                style={{ background: "var(--muted)", borderColor: "var(--border)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all"
                onClick={() => setShowAddModal(true)}
                style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", color: "white", fontSize: "12px", cursor: "pointer" }}
              >
                <Plus className="w-3.5 h-3.5" /> Add Person
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 min-w-40" style={{ background: "var(--muted)" }}>
              <Search className="w-3.5 h-3.5" style={{ color: "#475569" }} />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search persons..."
                className="bg-transparent outline-none flex-1"
                style={{ color: "#e2e8f0", fontSize: "12px" }}
              />
              {search && <button onClick={() => setSearch("")}><X className="w-3 h-3" style={{ color: "#475569" }} /></button>}
            </div>
            <select
              value={selectedDept}
              onChange={(e) => { setSelectedDept(e.target.value); setPage(1); }}
              className="px-3 py-1.5 rounded-lg outline-none"
              style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", border: "none" }}
            >
              <option value="all">All Departments</option>
              {depts.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setPage(1); }}
              className="px-3 py-1.5 rounded-lg outline-none"
              style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", border: "none" }}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          <table className="w-full">
            <thead style={{ position: "sticky", top: 0, background: "var(--card)", zIndex: 1 }}>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["Person", "Department", "Access Level", "Enrollment", "Last Seen", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left" style={{ color: "#475569", fontSize: "10px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((person) => (
                <tr
                  key={person.id}
                  className="transition-all cursor-pointer"
                  style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}
                  onClick={() => setSelectedPerson(person)}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(29,126,232,0.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: COLORS[person.img] + "20", color: COLORS[person.img], fontSize: "11px", fontWeight: 600 }}
                      >
                        {person.img}
                      </div>
                      <div>
                        <div style={{ color: "#e2e8f0", fontSize: "12px", fontWeight: 500 }}>{person.name}</div>
                        <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{person.id} · {person.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3" style={{ color: "#94a3b8", fontSize: "12px" }}>{person.dept}</td>
                  <td className="px-4 py-3" style={{ color: "#64748b", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{person.accessLevel}</td>
                  <td className="px-4 py-3">
                    {person.enrolled ? (
                      <div className="flex items-center gap-1.5">
                        <ScanFace className="w-3 h-3" style={{ color: "#10b981" }} />
                        <span style={{ color: "#10b981", fontSize: "11px" }}>{person.enrolledFaces}/5 angles</span>
                      </div>
                    ) : (
                      <span style={{ color: "#475569", fontSize: "11px" }}>Not enrolled</span>
                    )}
                  </td>
                  <td className="px-4 py-3" style={{ color: "#64748b", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{person.lastSeen}</td>
                  <td className="px-4 py-3"><StatusBadge status={person.status} /></td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg transition-all" title="View" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#3b82f6")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")} onClick={() => setSelectedPerson(person)}>
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg transition-all" title="Edit" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#f59e0b")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg transition-all" title={person.status === "active" ? "Deactivate" : "Activate"} style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = person.status === "active" ? "#ef4444" : "#10b981")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                        {person.status === "active" ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 flex-shrink-0" style={{ borderTop: "1px solid var(--border)" }}>
          <span style={{ color: "#475569", fontSize: "11px" }}>
            Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length} results
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg transition-all"
              style={{ color: page === 1 ? "#1e3a5f" : "#94a3b8", cursor: page === 1 ? "not-allowed" : "pointer" }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-7 h-7 rounded-lg transition-all"
                style={{
                  background: page === p ? "rgba(29,126,232,0.2)" : "transparent",
                  color: page === p ? "#60a5fa" : "#475569",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg"
              style={{ color: page === totalPages ? "#1e3a5f" : "#94a3b8", cursor: page === totalPages ? "not-allowed" : "pointer" }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Person detail panel */}
      {selectedPerson && (
        <div
          className="w-80 flex-shrink-0 flex flex-col overflow-hidden"
          style={{ background: "var(--card)", borderLeft: "1px solid var(--border)" }}
        >
          <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--border)" }}>
            <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500 }}>Person Profile</span>
            <button onClick={() => setSelectedPerson(null)} style={{ color: "#475569", cursor: "pointer" }}>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ scrollbarWidth: "thin" }}>
            {/* Avatar */}
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2"
                style={{ background: COLORS[selectedPerson.img] + "20", color: COLORS[selectedPerson.img], fontSize: "20px", fontWeight: 700 }}
              >
                {selectedPerson.img}
              </div>
              <h3 className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>{selectedPerson.name}</h3>
              <p style={{ color: "#64748b", fontSize: "11px" }}>{selectedPerson.role}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <StatusBadge status={selectedPerson.status} />
                <span style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{selectedPerson.id}</span>
              </div>
            </div>

            {/* Info sections */}
            {[
              { label: "Contact", items: [{ icon: Mail, text: selectedPerson.email }, { icon: Phone, text: selectedPerson.phone }] },
              { label: "Organization", items: [{ icon: Building, text: selectedPerson.dept }, { icon: Shield, text: selectedPerson.accessLevel }] },
              { label: "Registration", items: [{ icon: Calendar, text: `Registered: ${selectedPerson.registeredDate}` }, { icon: Eye, text: `Last seen: ${selectedPerson.lastSeen}` }] },
            ].map((section) => (
              <div key={section.label}>
                <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", marginBottom: "8px" }}>
                  {section.label.toUpperCase()}
                </div>
                <div className="space-y-2">
                  {section.items.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#475569" }} />
                        <span style={{ color: "#94a3b8", fontSize: "11px" }}>{item.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Face enrollment */}
            <div>
              <div style={{ color: "#334155", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", marginBottom: "8px" }}>
                FACE ENROLLMENT
              </div>
              <div className="flex gap-2">
                {["Front", "Left", "Right", "Up", "Down"].map((angle, i) => (
                  <div
                    key={angle}
                    className="flex-1 aspect-square rounded-lg flex flex-col items-center justify-center gap-1"
                    style={{
                      background: i < selectedPerson.enrolledFaces ? "rgba(16,185,129,0.12)" : "rgba(30,58,138,0.1)",
                      border: `1px solid ${i < selectedPerson.enrolledFaces ? "rgba(16,185,129,0.3)" : "rgba(30,58,138,0.15)"}`,
                    }}
                  >
                    <ScanFace className="w-3 h-3" style={{ color: i < selectedPerson.enrolledFaces ? "#10b981" : "#334155" }} />
                    <span style={{ color: i < selectedPerson.enrolledFaces ? "#10b981" : "#334155", fontSize: "8px" }}>{angle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="p-3 space-y-2" style={{ borderTop: "1px solid var(--border)" }}>
            <button className="w-full py-2 rounded-lg flex items-center justify-center gap-2 transition-all" style={{ background: "rgba(29,126,232,0.15)", color: "#60a5fa", fontSize: "12px", cursor: "pointer", border: "1px solid rgba(29,126,232,0.2)" }}>
              <Edit className="w-3.5 h-3.5" /> Edit Profile
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button className="py-2 rounded-lg flex items-center justify-center gap-1 transition-all" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", fontSize: "11px", cursor: "pointer", border: "1px solid rgba(16,185,129,0.2)" }}>
                <ScanFace className="w-3 h-3" /> Enroll Face
              </button>
              <button className="py-2 rounded-lg flex items-center justify-center gap-1 transition-all" style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", fontSize: "11px", cursor: "pointer", border: "1px solid rgba(239,68,68,0.2)" }}>
                <Trash2 className="w-3 h-3" /> Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Person Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }}>
          <div className="w-full max-w-lg rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>Register New Person</h2>
              <button onClick={() => setShowAddModal(false)} style={{ color: "#475569", cursor: "pointer" }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "First Name", placeholder: "Enter first name" },
                { label: "Last Name", placeholder: "Enter last name" },
                { label: "Email Address", placeholder: "email@securevault.bank" },
                { label: "Phone Number", placeholder: "+1-555-0000" },
                { label: "Department", placeholder: "Select department" },
                { label: "Job Title", placeholder: "Enter job title" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block mb-1.5" style={{ color: "#64748b", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    {f.label}
                  </label>
                  <input
                    placeholder={f.placeholder}
                    className="w-full px-3 py-2 rounded-lg outline-none"
                    style={{ background: "var(--muted)", color: "#e2e8f0", fontSize: "12px", border: "1px solid var(--border)" }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2 rounded-lg transition-all"
                style={{ background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2 rounded-lg transition-all"
                style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", color: "white", fontSize: "12px", cursor: "pointer" }}
              >
                Register Person
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
