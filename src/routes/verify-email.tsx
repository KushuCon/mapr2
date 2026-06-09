import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/verify-email")({
  component: VerifyEmail,
});

function VerifyEmail() {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) { setStatus("error"); setMessage("No token found in link."); return; }

    api.get(`/auth/verify-email?token=${token}`)
      .then((res) => { setStatus("success"); setMessage(res.data.message); })
      .catch((err) => { setStatus("error"); setMessage(err?.response?.data?.message || "Verification failed."); });
  }, []);


  
  return (
    <div style={{ background: "#0f0c1e", minHeight: "100vh" }} className="flex items-center justify-center px-4">
      <div className="glass-strong rounded-3xl p-8 max-w-sm w-full text-center shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7)]">
        <div className="font-mono-eco text-[9px] tracking-[0.4em] uppercase text-secondary mb-4">◦ EchoMap</div>

        {status === "loading" && (
          <>
            <Loader2 className="size-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-foreground/60 text-sm">Verifying your email…</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="text-4xl mb-4">✓</div>
            <h2 className="font-display italic text-2xl mb-2">You're verified.</h2>
            <p className="text-foreground/50 text-sm mb-6">{message}</p>
            <Link to="/app" className="inline-block px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium text-sm">
              Go to EchoMap →
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <div className="text-4xl mb-4">✗</div>
            <h2 className="font-display italic text-2xl mb-2">Link invalid.</h2>
            <p className="text-foreground/50 text-sm mb-6">{message}</p>
            <Link to="/" className="inline-block px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium text-sm">
              Back to home →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}