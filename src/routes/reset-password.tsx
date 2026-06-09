import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { api } from "@/lib/api";
import { Loader2, Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";

export const Route = createFileRoute("/reset-password")({
  component: ResetPassword,
});

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [status, setStatus]     = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage]   = useState("");

  const token = new URLSearchParams(window.location.search).get("token") || "";

  const submit = async () => {
    if (!password || password !== confirm) {
      setStatus("error"); setMessage("Passwords don't match."); return;
    }
    if (password.length < 6) {
      setStatus("error"); setMessage("Password must be at least 6 characters."); return;
    }
    setLoading(true);
    try {
      const res = await api.post("/auth/reset-password", { token, password });
      setStatus("success"); setMessage(res.data.message);
    } catch (err: any) {
      setStatus("error"); setMessage(err?.response?.data?.message || "Reset failed. Link may have expired.");
    } finally {
      setLoading(false);
    }
  };

  
  return (
    <div style={{ background: "#0f0c1e", minHeight: "100vh" }}
      className="flex items-center justify-center px-4">

      <div style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "24px",
        padding: "36px",
        width: "100%",
        maxWidth: "380px",
        boxShadow: "0 40px 100px -20px rgba(0,0,0,0.8)",
      }}>
        {/* Brand */}
        <div style={{
          fontSize: "9px", letterSpacing: "0.4em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.35)",
          marginBottom: "8px", fontFamily: "monospace"
        }}>
          ◦ EchoMap
        </div>

        {status === "success" ? (
          /* ── Success state ── */
          <div style={{ textAlign: "center", paddingTop: "8px" }}>
            <CheckCircle2 style={{ color: "#f0a500", width: 40, height: 40, margin: "0 auto 16px" }} />
            <h2 style={{ color: "#f0f0f8", fontSize: "22px", fontStyle: "italic", marginBottom: "8px" }}>
              Password updated.
            </h2>
            <p style={{ color: "rgba(240,240,248,0.45)", fontSize: "13px", marginBottom: "28px" }}>
              You can now sign in with your new password.
            </p>
            <Link to="/app" style={{
              display: "inline-block", padding: "12px 28px",
              background: "#f0a500", color: "#0f0c1e",
              borderRadius: "999px", fontWeight: 600, fontSize: "14px",
              textDecoration: "none"
            }}>
              Go to EchoMap →
            </Link>
          </div>
        ) : (
          /* ── Form state ── */
          <>
            <h2 style={{ color: "#f0f0f8", fontSize: "26px", fontStyle: "italic", marginBottom: "4px" }}>
              New password.
            </h2>
            <p style={{ color: "rgba(240,240,248,0.4)", fontSize: "12px", marginBottom: "28px" }}>
              Choose something strong.
            </p>

            {/* Password input */}
            <div style={{ position: "relative", marginBottom: "12px" }}>
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New password"
                style={{
                  width: "100%", boxSizing: "border-box",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px", padding: "14px 44px 14px 16px",
                  color: "#f0f0f8", fontSize: "14px", outline: "none",
                }}
              />
              <button type="button" onClick={() => setShowPw(v => !v)} style={{
                position: "absolute", right: "14px", top: "50%",
                transform: "translateY(-50%)", background: "none",
                border: "none", cursor: "pointer", color: "rgba(240,240,248,0.4)",
                display: "flex", alignItems: "center"
              }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Confirm input */}
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm password"
              onKeyDown={(e) => e.key === "Enter" && submit()}
              style={{
                width: "100%", boxSizing: "border-box",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px", padding: "14px 16px",
                color: "#f0f0f8", fontSize: "14px", outline: "none",
                marginBottom: "8px",
              }}
            />

            {/* Error message */}
            {status === "error" && (
              <div style={{ display: "flex", alignItems: "center", gap: "6px",
                color: "#f87171", fontSize: "12px", marginBottom: "12px" }}>
                <XCircle size={14} />
                {message}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={submit}
              disabled={loading || !password || !confirm}
              style={{
                width: "100%", padding: "14px",
                background: loading || !password || !confirm ? "rgba(240,165,0,0.4)" : "#f0a500",
                color: "#0f0c1e", borderRadius: "999px", border: "none",
                fontWeight: 600, fontSize: "14px", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: "8px", marginTop: "4px", transition: "opacity 0.2s"
              }}
            >
              {loading ? <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> : "Reset password"}
            </button>
          </>
        )}
      </div>

      {/* Spinner keyframe */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}