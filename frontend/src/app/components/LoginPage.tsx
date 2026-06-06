import { useState } from "react";
import { Shield, Eye, EyeOff, Lock, User, AlertTriangle } from "lucide-react";

interface LoginPageProps {
  onLogin: (user: { name: string; role: string; email: string }) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mfaStep, setMfaStep] = useState(false);
  const [mfaCode, setMfaCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username || !password) {
      setError("Please enter your credentials.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (username === "admin" && password === "admin123") {
        setMfaStep(true);
      } else if (username === "operator" && password === "op123") {
        setMfaStep(true);
      } else {
        setError("Invalid credentials. Try admin/admin123 or operator/op123.");
      }
    }, 1200);
  };

  const handleMfa = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mfaCode === "123456" || mfaCode.length === 6) {
        const isAdmin = username === "admin";
        onLogin({
          name: isAdmin ? "Admin Chen" : "Operator Rivera",
          role: isAdmin ? "Administrator" : "Operator",
          email: isAdmin ? "admin@securevault.bank" : "operator@securevault.bank",
        });
      } else {
        setError("Invalid MFA code. Enter any 6 digits.");
      }
    }, 800);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #040710 0%, #0a0e1a 50%, #060d1f 100%)" }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(29,126,232,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(29,126,232,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glow orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(29,126,232,0.08) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ background: "linear-gradient(135deg, #1d7ee8, #0ea5e9)", boxShadow: "0 0 32px rgba(29,126,232,0.4)" }}
          >
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-white mb-1" style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "-0.02em" }}>
            SecureVault AI
          </h1>
          <p style={{ color: "#64748b", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
            FACE RECOGNITION & SURVEILLANCE SYSTEM
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-xl p-8 border"
          style={{
            background: "rgba(15, 22, 41, 0.95)",
            borderColor: "rgba(29, 126, 232, 0.2)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {!mfaStep ? (
            <>
              <div className="mb-6">
                <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 500 }}>
                  Operator Sign In
                </h2>
                <p style={{ color: "#64748b", fontSize: "12px" }}>Authorized personnel only. All access is monitored.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block mb-1.5" style={{ color: "#94a3b8", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#475569" }} />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter username"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border outline-none transition-all"
                      style={{
                        background: "#1a2540",
                        borderColor: "rgba(30, 58, 138, 0.4)",
                        color: "#e2e8f0",
                        fontSize: "13px",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#1d7ee8")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(30, 58, 138, 0.4)")}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5" style={{ color: "#94a3b8", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#475569" }} />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full pl-10 pr-10 py-2.5 rounded-lg border outline-none transition-all"
                      style={{
                        background: "#1a2540",
                        borderColor: "rgba(30, 58, 138, 0.4)",
                        color: "#e2e8f0",
                        fontSize: "13px",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#1d7ee8")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(30, 58, 138, 0.4)")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: "#475569" }}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div
                    className="flex items-center gap-2 p-3 rounded-lg"
                    style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
                  >
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" style={{ color: "#ef4444" }} />
                    <span style={{ color: "#fca5a5", fontSize: "12px" }}>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-lg transition-all mt-2"
                  style={{
                    background: loading ? "#334155" : "linear-gradient(135deg, #1d7ee8, #0ea5e9)",
                    color: "white",
                    fontWeight: 500,
                    fontSize: "13px",
                    boxShadow: loading ? "none" : "0 4px 20px rgba(29,126,232,0.35)",
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? "Authenticating..." : "Sign In"}
                </button>
              </form>

              <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(30, 58, 138, 0.2)" }}>
                <p style={{ color: "#334155", fontSize: "11px", textAlign: "center" }}>
                  Demo: <span style={{ color: "#475569" }}>admin/admin123</span> or{" "}
                  <span style={{ color: "#475569" }}>operator/op123</span>
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6">
                <div
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full mb-3"
                  style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)" }}
                >
                  <Shield className="w-5 h-5" style={{ color: "#10b981" }} />
                </div>
                <h2 className="text-white mb-1" style={{ fontSize: "16px", fontWeight: 500 }}>
                  Two-Factor Authentication
                </h2>
                <p style={{ color: "#64748b", fontSize: "12px" }}>Enter the 6-digit code from your authenticator app.</p>
              </div>

              <form onSubmit={handleMfa} className="space-y-4">
                <div>
                  <label className="block mb-1.5" style={{ color: "#94a3b8", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Verification Code
                  </label>
                  <input
                    type="text"
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="000000"
                    className="w-full px-4 py-3 rounded-lg border outline-none transition-all text-center"
                    style={{
                      background: "#1a2540",
                      borderColor: "rgba(30, 58, 138, 0.4)",
                      color: "#e2e8f0",
                      fontSize: "20px",
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: "0.3em",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#1d7ee8")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(30, 58, 138, 0.4)")}
                    autoFocus
                  />
                </div>

                {error && (
                  <div
                    className="flex items-center gap-2 p-3 rounded-lg"
                    style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}
                  >
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" style={{ color: "#ef4444" }} />
                    <span style={{ color: "#fca5a5", fontSize: "12px" }}>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || mfaCode.length < 6}
                  className="w-full py-2.5 rounded-lg transition-all"
                  style={{
                    background: loading || mfaCode.length < 6 ? "#334155" : "linear-gradient(135deg, #10b981, #059669)",
                    color: "white",
                    fontWeight: 500,
                    fontSize: "13px",
                    boxShadow: mfaCode.length === 6 ? "0 4px 20px rgba(16,185,129,0.3)" : "none",
                    cursor: loading || mfaCode.length < 6 ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? "Verifying..." : "Verify & Access System"}
                </button>

                <button
                  type="button"
                  onClick={() => { setMfaStep(false); setError(""); setMfaCode(""); }}
                  className="w-full py-2 rounded-lg transition-all"
                  style={{ background: "transparent", color: "#64748b", fontSize: "12px", cursor: "pointer" }}
                >
                  Back to Sign In
                </button>
              </form>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center space-y-1">
          <p style={{ color: "#334155", fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>
            SECUREVAULT BANK · SURVEILLANCE DIVISION
          </p>
          <p style={{ color: "#1e3a5f", fontSize: "10px" }}>
            All access attempts are logged and monitored · v4.2.1
          </p>
        </div>
      </div>
    </div>
  );
}
