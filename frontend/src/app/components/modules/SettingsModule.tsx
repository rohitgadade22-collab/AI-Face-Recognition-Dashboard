import { useState } from "react";
import {
  Brain, Camera, Bell, Shield, Database, Settings, Save,
  ToggleLeft, ToggleRight, Sliders, Globe, Lock
} from "lucide-react";

const TABS = [
  { id: "ai", label: "AI Models", icon: Brain },
  { id: "cameras", label: "Camera Parameters", icon: Camera },
  { id: "alerts", label: "Alert Rules", icon: Bell },
  { id: "notifications", label: "Notifications", icon: Globe },
  { id: "retention", label: "Data Retention", icon: Database },
  { id: "security", label: "Security", icon: Lock },
];

function ToggleRow({ label, desc, defaultOn = false }: { label: string; desc: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
      <div>
        <div style={{ color: "#e2e8f0", fontSize: "13px" }}>{label}</div>
        <div style={{ color: "#475569", fontSize: "11px" }}>{desc}</div>
      </div>
      <button
        onClick={() => setOn(!on)}
        className="w-10 h-5 rounded-full relative transition-all flex-shrink-0"
        style={{ background: on ? "#1d7ee8" : "#334155", cursor: "pointer" }}
      >
        <div className="absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all" style={{ left: on ? "22px" : "2px", boxShadow: "0 1px 3px rgba(0,0,0,0.3)" }} />
      </button>
    </div>
  );
}

function SliderRow({ label, desc, value, min, max, unit }: { label: string; desc: string; value: number; min: number; max: number; unit: string }) {
  const [v, setV] = useState(value);
  return (
    <div className="py-3" style={{ borderBottom: "1px solid rgba(30,58,138,0.08)" }}>
      <div className="flex items-center justify-between mb-2">
        <div>
          <div style={{ color: "#e2e8f0", fontSize: "13px" }}>{label}</div>
          <div style={{ color: "#475569", fontSize: "11px" }}>{desc}</div>
        </div>
        <span style={{ color: "#60a5fa", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>{v}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{ background: `linear-gradient(to right, #1d7ee8 ${((v - min) / (max - min)) * 100}%, rgba(30,58,138,0.3) ${((v - min) / (max - min)) * 100}%)` }}
      />
    </div>
  );
}

export function SettingsModule() {
  const [activeTab, setActiveTab] = useState("ai");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Sidebar nav */}
      <div className="w-52 flex-shrink-0 p-3" style={{ background: "var(--card)", borderRight: "1px solid var(--border)" }}>
        <div className="mb-4 px-2">
          <h1 className="text-white" style={{ fontSize: "15px", fontWeight: 600 }}>Settings</h1>
          <p style={{ color: "#64748b", fontSize: "11px" }}>System configuration</p>
        </div>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg mb-0.5 transition-all"
              style={{
                background: active ? "rgba(29,126,232,0.15)" : "transparent",
                color: active ? "#60a5fa" : "#64748b",
                border: `1px solid ${active ? "rgba(29,126,232,0.25)" : "transparent"}`,
                cursor: "pointer",
              }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span style={{ fontSize: "12px" }}>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5" style={{ scrollbarWidth: "thin" }}>
        <div className="max-w-2xl">
          {activeTab === "ai" && (
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>AI Model Configuration</h2>
              <p style={{ color: "#64748b", fontSize: "11px", marginBottom: "20px" }}>Configure face recognition and AI detection parameters</p>
              <ToggleRow label="Face Recognition Engine" desc="Enable real-time face recognition across all cameras" defaultOn />
              <ToggleRow label="Unknown Person Detection" desc="Alert when unregistered faces are detected" defaultOn />
              <ToggleRow label="Blacklist Monitoring" desc="Immediate alerts for blacklisted individuals" defaultOn />
              <ToggleRow label="Mask Detection" desc="Detect face masks and trigger alerts (if policy enabled)" />
              <ToggleRow label="Behavior Analysis" desc="Detect unusual loitering or suspicious behavior patterns" />
              <ToggleRow label="Object Detection" desc="Detect weapons or prohibited items (requires GPU upgrade)" />
              <SliderRow label="Recognition Confidence Threshold" desc="Minimum confidence score to accept a face match" value={85} min={60} max={99} unit="%" />
              <SliderRow label="False Positive Tolerance" desc="Balance between missed detections and false positives" value={15} min={1} max={40} unit="%" />
              <SliderRow label="Detection Frame Rate" desc="AI processing rate — affects CPU/GPU usage" value={10} min={1} max={30} unit="fps" />
            </div>
          )}

          {activeTab === "cameras" && (
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>Camera Parameters</h2>
              <p style={{ color: "#64748b", fontSize: "11px", marginBottom: "20px" }}>Default settings applied to all cameras (overridable per camera)</p>
              <SliderRow label="Brightness Threshold" desc="Alert when brightness drops below this level" value={60} min={20} max={100} unit="%" />
              <SliderRow label="Sharpness Threshold" desc="Alert when image sharpness drops below this level" value={70} min={20} max={100} unit="%" />
              <SliderRow label="Motion Sensitivity" desc="Sensitivity for motion-triggered recording" value={65} min={10} max={100} unit="%" />
              <ToggleRow label="Auto Night Mode" desc="Automatically switch to IR mode in low-light conditions" defaultOn />
              <ToggleRow label="Auto Restart on Failure" desc="Automatically attempt to reconnect offline cameras" defaultOn />
              <ToggleRow label="Frame Buffering" desc="Keep 30-second rolling buffer for all camera feeds" defaultOn />
              <SliderRow label="Reconnect Timeout" desc="Seconds before marking a camera as offline after connectivity loss" value={30} min={5} max={300} unit="s" />
            </div>
          )}

          {activeTab === "alerts" && (
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>Alert Rules Configuration</h2>
              <p style={{ color: "#64748b", fontSize: "11px", marginBottom: "20px" }}>Define conditions that trigger security alerts</p>
              <ToggleRow label="Unknown Person Alerts" desc="Create alert when unregistered person detected" defaultOn />
              <ToggleRow label="Multiple Failed Authentications" desc="Alert after 3 consecutive face match failures" defaultOn />
              <ToggleRow label="Restricted Zone Breach" desc="Alert when unauthorized access to restricted zone" defaultOn />
              <ToggleRow label="After-Hours Access" desc="Alert on access outside business hours (6AM–9PM)" defaultOn />
              <ToggleRow label="Camera Offline Alert" desc="Alert when any camera goes offline" defaultOn />
              <ToggleRow label="Camera Tampering Alert" desc="Alert when camera angle or position changes unexpectedly" />
              <SliderRow label="Alert Auto-Escalation Time" desc="Minutes before unacknowledged alerts escalate to supervisor" value={15} min={1} max={60} unit="min" />
              <SliderRow label="Critical Alert Response SLA" desc="Minutes within which critical alerts must be acknowledged" value={5} min={1} max={30} unit="min" />
            </div>
          )}

          {activeTab === "notifications" && (
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>Notification Preferences</h2>
              <p style={{ color: "#64748b", fontSize: "11px", marginBottom: "20px" }}>Configure how and where alerts are delivered</p>
              <ToggleRow label="In-App Notifications" desc="Show notification panel in the application" defaultOn />
              <ToggleRow label="Email Alerts — Critical" desc="Send email for critical priority alerts" defaultOn />
              <ToggleRow label="Email Alerts — High" desc="Send email for high priority alerts" defaultOn />
              <ToggleRow label="Email Alerts — Medium" desc="Send email for medium priority alerts" />
              <ToggleRow label="SMS Alerts — Critical Only" desc="Send SMS for critical alerts (carrier rates apply)" />
              <ToggleRow label="Daily Summary Report" desc="Send daily report digest at 06:00 each morning" defaultOn />
              <ToggleRow label="Webhook Integration" desc="Post alert events to configured webhook endpoint" />
              <div className="py-3 mt-2">
                <label className="block mb-1.5" style={{ color: "#64748b", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Notification Email Recipients</label>
                <input defaultValue="security@securevault.bank, ops@securevault.bank" className="w-full px-3 py-2 rounded-lg outline-none" style={{ background: "var(--muted)", color: "#e2e8f0", fontSize: "12px", border: "1px solid var(--border)" }} />
              </div>
            </div>
          )}

          {activeTab === "retention" && (
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>Data Retention Policy</h2>
              <p style={{ color: "#64748b", fontSize: "11px", marginBottom: "20px" }}>Configure how long data is stored before automatic deletion</p>
              <SliderRow label="Camera Recording Retention" desc="Days to keep camera recordings before auto-deletion" value={30} min={7} max={365} unit=" days" />
              <SliderRow label="Alert History Retention" desc="Days to retain alert records in the system" value={90} min={30} max={730} unit=" days" />
              <SliderRow label="Incident Data Retention" desc="Days to retain incident reports and evidence" value={365} min={90} max={730} unit=" days" />
              <SliderRow label="Audit Log Retention" desc="Days to retain system audit logs" value={365} min={90} max={730} unit=" days" />
              <ToggleRow label="Automatic Data Archiving" desc="Archive old records to cold storage instead of deletion" defaultOn />
              <ToggleRow label="GDPR Compliance Mode" desc="Enable automated PII anonymization per retention schedule" defaultOn />
              <ToggleRow label="Legal Hold Override" desc="Prevent deletion of data under active legal hold" defaultOn />
            </div>
          )}

          {activeTab === "security" && (
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 600 }}>Security Configuration</h2>
              <p style={{ color: "#64748b", fontSize: "11px", marginBottom: "20px" }}>Authentication, session management, and access controls</p>
              <ToggleRow label="Enforce Multi-Factor Authentication" desc="Require MFA for all user logins" defaultOn />
              <ToggleRow label="IP Allowlist Enforcement" desc="Restrict access to approved IP ranges only" />
              <ToggleRow label="Session Activity Logging" desc="Log all user session actions for audit compliance" defaultOn />
              <ToggleRow label="Brute Force Protection" desc="Lock accounts after 5 failed login attempts" defaultOn />
              <SliderRow label="Session Timeout" desc="Auto-logout inactive sessions after N minutes" value={30} min={5} max={120} unit=" min" />
              <SliderRow label="Password Expiry Period" desc="Force password reset every N days" value={90} min={30} max={365} unit=" days" />
              <ToggleRow label="Single Session Enforcement" desc="Prevent concurrent logins from multiple devices" />
              <ToggleRow label="Encrypted Video Storage" desc="Store all video recordings with AES-256 encryption" defaultOn />
            </div>
          )}

          <div className="mt-6 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all"
              style={{
                background: saved ? "rgba(16,185,129,0.15)" : "linear-gradient(135deg, #1d7ee8, #0ea5e9)",
                color: saved ? "#10b981" : "white",
                fontSize: "13px",
                cursor: "pointer",
                border: saved ? "1px solid rgba(16,185,129,0.3)" : "none",
                boxShadow: !saved ? "0 4px 14px rgba(29,126,232,0.3)" : "none",
              }}
            >
              <Save className="w-4 h-4" />
              {saved ? "Changes Saved!" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
