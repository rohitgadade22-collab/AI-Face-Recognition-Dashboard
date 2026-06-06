import { useState } from "react";
import {
  Camera, Check, RotateCcw, ChevronDown, ScanFace, User,
  Wifi, WifiOff, Maximize2, ZoomIn, Save, X, AlertTriangle, CheckCircle
} from "lucide-react";

const ANGLES = [
  { id: "front", label: "Front", description: "Look straight ahead", icon: "⊙" },
  { id: "left", label: "Left", description: "Turn head slightly left", icon: "◁" },
  { id: "right", label: "Right", description: "Turn head slightly right", icon: "▷" },
  { id: "up", label: "Up", description: "Tilt head slightly up", icon: "△" },
  { id: "down", label: "Down", description: "Tilt head slightly down", icon: "▽" },
];

const QUALITY_COLORS: Record<string, string> = {
  excellent: "#10b981",
  good: "#3b82f6",
  fair: "#f59e0b",
  poor: "#ef4444",
};

export function FaceRegistrationModule() {
  const [selectedPerson, setSelectedPerson] = useState("");
  const [activeAngle, setActiveAngle] = useState(0);
  const [captured, setCaptured] = useState<Record<string, { quality: string; score: number } | null>>({
    front: null, left: null, right: null, up: null, down: null,
  });
  const [capturing, setCapturing] = useState(false);
  const [cameraActive, setCameraActive] = useState(true);

  const captureAngle = () => {
    setCapturing(true);
    setTimeout(() => {
      const qualities = ["excellent", "good", "fair"];
      const quality = qualities[Math.floor(Math.random() * 3)];
      const scores: Record<string, number> = { excellent: 94 + Math.floor(Math.random() * 6), good: 80 + Math.floor(Math.random() * 14), fair: 65 + Math.floor(Math.random() * 15) };
      const angle = ANGLES[activeAngle].id;
      setCaptured((prev) => ({ ...prev, [angle]: { quality, score: scores[quality] } }));
      setCapturing(false);
      if (activeAngle < ANGLES.length - 1) {
        setTimeout(() => setActiveAngle((a) => a + 1), 400);
      }
    }, 1500);
  };

  const retakeAngle = (angleId: string) => {
    setCaptured((prev) => ({ ...prev, [angleId]: null }));
    setActiveAngle(ANGLES.findIndex((a) => a.id === angleId));
  };

  const completedCount = Object.values(captured).filter(Boolean).length;
  const allComplete = completedCount === 5;

  const PERSONS_LIST = ["Sarah Chen — P001", "Marcus Johnson — P002", "Ahmed Al-Hassan — P003", "David Kim — P005", "Yuki Tanaka — P010"];

  return (
    <div className="h-full overflow-y-auto p-4" style={{ scrollbarWidth: "thin" }}>
      <div className="mb-5">
        <h1 className="text-white" style={{ fontSize: "16px", fontWeight: 600 }}>Face Registration</h1>
        <p style={{ color: "#64748b", fontSize: "11px" }}>Capture multiple face angles to build a complete biometric profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Camera panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Person selector */}
          <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <label className="block mb-2" style={{ color: "#64748b", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Select Person
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#475569" }} />
              <select
                value={selectedPerson}
                onChange={(e) => setSelectedPerson(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 rounded-lg outline-none appearance-none"
                style={{ background: "var(--muted)", color: "#e2e8f0", fontSize: "13px", border: "1px solid var(--border)" }}
              >
                <option value="">Select a person to register...</option>
                {PERSONS_LIST.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "#475569" }} />
            </div>
          </div>

          {/* Camera view */}
          <div className="rounded-xl border overflow-hidden" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            {/* Camera header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-1.5 px-2 py-1 rounded"
                  style={{ background: cameraActive ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)" }}
                >
                  {cameraActive ? (
                    <Wifi className="w-3 h-3" style={{ color: "#10b981" }} />
                  ) : (
                    <WifiOff className="w-3 h-3" style={{ color: "#ef4444" }} />
                  )}
                  <span style={{ color: cameraActive ? "#10b981" : "#ef4444", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>
                    {cameraActive ? "CAMERA ACTIVE" : "CAMERA OFFLINE"}
                  </span>
                </div>
                <span style={{ color: "#475569", fontSize: "11px" }}>Enrollment Camera — Station 1</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1.5 rounded" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#94a3b8")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded" style={{ color: "#475569", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#94a3b8")} onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}>
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setCameraActive(!cameraActive)}
                  className="p-1.5 rounded"
                  style={{ color: cameraActive ? "#10b981" : "#ef4444", cursor: "pointer" }}
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Camera preview */}
            <div
              className="relative flex items-center justify-center"
              style={{ background: "#050810", height: "300px", aspectRatio: "auto" }}
            >
              {/* Simulated camera feed */}
              {cameraActive ? (
                <>
                  {/* Grid overlay */}
                  <div className="absolute inset-0 pointer-events-none" style={{
                    backgroundImage: "linear-gradient(rgba(29,126,232,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(29,126,232,0.04) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }} />

                  {/* Face detection box */}
                  <div className="relative">
                    <div
                      className="w-40 h-48 relative flex items-center justify-center"
                      style={{ border: "2px solid #1d7ee8", borderRadius: "4px", boxShadow: "0 0 20px rgba(29,126,232,0.3)" }}
                    >
                      {/* Corner accents */}
                      {[["top-0 left-0", "-top-px -left-px"], ["top-0 right-0", "-top-px -right-px"], ["bottom-0 left-0", "-bottom-px -left-px"], ["bottom-0 right-0", "-bottom-px -right-px"]].map(([pos], ci) => (
                        <div key={ci} className={`absolute ${pos} w-4 h-4`}
                          style={{ border: "2px solid #0ea5e9", borderRight: ci % 2 === 0 ? "none" : "2px solid #0ea5e9", borderLeft: ci % 2 === 0 ? "2px solid #0ea5e9" : "none", borderBottom: ci < 2 ? "none" : "2px solid #0ea5e9", borderTop: ci < 2 ? "2px solid #0ea5e9" : "none" }}
                        />
                      ))}

                      <div className="text-center space-y-2">
                        <div
                          className="w-16 h-16 rounded-full mx-auto flex items-center justify-center"
                          style={{ background: "rgba(29,126,232,0.15)", border: "1px solid rgba(29,126,232,0.3)" }}
                        >
                          <User className="w-8 h-8" style={{ color: "#1d7ee8" }} />
                        </div>
                        <div style={{ color: "#1d7ee8", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>FACE DETECTED</div>
                      </div>
                    </div>

                    {/* Scan line */}
                    <div
                      className="absolute left-0 right-0 h-px pointer-events-none"
                      style={{
                        background: "linear-gradient(90deg, transparent, #1d7ee8, transparent)",
                        animation: "scanLine 2s linear infinite",
                        top: "50%",
                      }}
                    />
                  </div>

                  {/* Current angle instruction */}
                  <div
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg text-center"
                    style={{ background: "rgba(15,22,41,0.9)", border: "1px solid rgba(29,126,232,0.3)" }}
                  >
                    <div style={{ color: "#60a5fa", fontSize: "12px", fontWeight: 500 }}>{ANGLES[activeAngle]?.description}</div>
                    <div style={{ color: "#475569", fontSize: "10px" }}>Angle {activeAngle + 1} of 5</div>
                  </div>

                  {/* AI metrics overlay */}
                  <div
                    className="absolute top-3 right-3 space-y-1 text-right"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {[["BRIGHTNESS", "87%", "#10b981"], ["SHARPNESS", "92%", "#10b981"], ["ALIGNMENT", "OK", "#10b981"]].map(([k, v, c]) => (
                      <div key={k} className="flex items-center gap-2 justify-end">
                        <span style={{ color: "#475569", fontSize: "9px" }}>{k}</span>
                        <span style={{ color: c, fontSize: "9px" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <WifiOff className="w-10 h-10 mx-auto mb-2" style={{ color: "#334155" }} />
                  <p style={{ color: "#475569", fontSize: "12px" }}>Camera offline</p>
                  <button className="mt-2 px-3 py-1 rounded" style={{ background: "rgba(29,126,232,0.15)", color: "#60a5fa", fontSize: "11px", cursor: "pointer" }} onClick={() => setCameraActive(true)}>
                    Reconnect
                  </button>
                </div>
              )}
            </div>

            {/* Capture controls */}
            <div className="flex items-center justify-between px-4 py-3" style={{ borderTop: "1px solid var(--border)" }}>
              <div style={{ color: "#475569", fontSize: "11px" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#60a5fa" }}>{completedCount}</span>/5 angles captured
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => retakeAngle(ANGLES[activeAngle]?.id)}
                  disabled={!captured[ANGLES[activeAngle]?.id]}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all"
                  style={{
                    background: "var(--muted)", color: "#94a3b8", fontSize: "12px", cursor: "pointer",
                    opacity: !captured[ANGLES[activeAngle]?.id] ? 0.4 : 1,
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake
                </button>
                <button
                  onClick={captureAngle}
                  disabled={capturing || !selectedPerson || !cameraActive || allComplete}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg transition-all"
                  style={{
                    background: capturing ? "#334155" : "linear-gradient(135deg, #1d7ee8, #0ea5e9)",
                    color: "white", fontSize: "12px", cursor: "pointer",
                    opacity: (!selectedPerson || !cameraActive || allComplete) ? 0.5 : 1,
                    boxShadow: !capturing ? "0 4px 12px rgba(29,126,232,0.3)" : "none",
                  }}
                >
                  <Camera className="w-3.5 h-3.5" />
                  {capturing ? "Capturing..." : allComplete ? "All Captured" : `Capture ${ANGLES[activeAngle]?.label}`}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-4">
          {/* Angle progress */}
          <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <h3 className="text-white mb-3" style={{ fontSize: "13px", fontWeight: 500 }}>Capture Progress</h3>

            {/* Overall progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span style={{ color: "#64748b", fontSize: "11px" }}>Overall enrollment</span>
                <span style={{ color: "#e2e8f0", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{completedCount}/5</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(30,58,138,0.2)" }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${(completedCount / 5) * 100}%`, background: "linear-gradient(90deg, #1d7ee8, #0ea5e9)" }}
                />
              </div>
            </div>

            {/* Angle list */}
            <div className="space-y-2">
              {ANGLES.map((angle, i) => {
                const cap = captured[angle.id];
                const isActive = i === activeAngle;
                return (
                  <div
                    key={angle.id}
                    className="flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-all"
                    onClick={() => setActiveAngle(i)}
                    style={{
                      background: isActive ? "rgba(29,126,232,0.1)" : "var(--muted)",
                      border: `1px solid ${isActive ? "rgba(29,126,232,0.25)" : "transparent"}`,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: cap ? "rgba(16,185,129,0.15)" : isActive ? "rgba(29,126,232,0.15)" : "rgba(30,58,138,0.15)",
                        border: `1px solid ${cap ? "rgba(16,185,129,0.3)" : isActive ? "rgba(29,126,232,0.3)" : "transparent"}`,
                      }}
                    >
                      {cap ? (
                        <Check className="w-4 h-4" style={{ color: "#10b981" }} />
                      ) : (
                        <ScanFace className="w-4 h-4" style={{ color: isActive ? "#60a5fa" : "#334155" }} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div style={{ color: cap ? "#10b981" : isActive ? "#60a5fa" : "#94a3b8", fontSize: "12px", fontWeight: 500 }}>
                        {angle.label}
                      </div>
                      <div style={{ color: "#475569", fontSize: "10px" }}>{angle.description}</div>
                    </div>
                    {cap && (
                      <div className="text-right">
                        <div style={{ color: QUALITY_COLORS[cap.quality], fontSize: "10px", fontWeight: 500 }}>{cap.quality}</div>
                        <div style={{ color: "#475569", fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{cap.score}%</div>
                      </div>
                    )}
                    {isActive && !cap && (
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "#1d7ee8", boxShadow: "0 0 4px #1d7ee8" }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quality indicators */}
          <div className="p-4 rounded-xl border" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            <h3 className="text-white mb-3" style={{ fontSize: "13px", fontWeight: 500 }}>Image Quality</h3>
            <div className="space-y-3">
              {[
                { label: "Face Visibility", value: 94, status: "excellent" },
                { label: "Lighting", value: 87, status: "good" },
                { label: "Sharpness", value: 91, status: "excellent" },
                { label: "Pose Alignment", value: 88, status: "good" },
              ].map((q) => (
                <div key={q.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ color: "#94a3b8", fontSize: "11px" }}>{q.label}</span>
                    <span style={{ color: QUALITY_COLORS[q.status], fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{q.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(30,58,138,0.2)" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${q.value}%`, background: QUALITY_COLORS[q.status] }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="p-4 rounded-xl border space-y-2" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            {allComplete ? (
              <div className="flex items-center gap-2 p-3 rounded-lg mb-3" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <CheckCircle className="w-4 h-4" style={{ color: "#10b981" }} />
                <span style={{ color: "#10b981", fontSize: "12px" }}>All angles captured successfully</span>
              </div>
            ) : !selectedPerson ? (
              <div className="flex items-center gap-2 p-3 rounded-lg mb-3" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
                <AlertTriangle className="w-4 h-4" style={{ color: "#f59e0b" }} />
                <span style={{ color: "#d97706", fontSize: "12px" }}>Select a person to begin enrollment</span>
              </div>
            ) : null}

            <button
              disabled={!allComplete || !selectedPerson}
              className="w-full py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all"
              style={{
                background: allComplete && selectedPerson ? "linear-gradient(135deg, #10b981, #059669)" : "#1e3a5f",
                color: allComplete && selectedPerson ? "white" : "#334155",
                fontSize: "12px", cursor: allComplete && selectedPerson ? "pointer" : "not-allowed",
                boxShadow: allComplete && selectedPerson ? "0 4px 12px rgba(16,185,129,0.3)" : "none",
              }}
            >
              <Save className="w-3.5 h-3.5" /> Save Enrollment
            </button>
            <button
              className="w-full py-2 rounded-lg transition-all"
              onClick={() => { setCaptured({ front: null, left: null, right: null, up: null, down: null }); setActiveAngle(0); }}
              style={{ background: "var(--muted)", color: "#64748b", fontSize: "12px", cursor: "pointer" }}
            >
              <span className="flex items-center justify-center gap-2"><X className="w-3 h-3" /> Clear All Captures</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanLine {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
}
