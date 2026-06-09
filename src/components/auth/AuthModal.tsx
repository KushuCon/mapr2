import { useState } from "react";
import { motion } from "framer-motion";
import { X, Loader2, Eye, EyeOff } from "lucide-react";
import { authApi, api } from "@/lib/api";
import { useStore } from "@/lib/store";
import toast from "react-hot-toast";

const ease = [0.16, 1, 0.3, 1] as const;

interface Props {
  onClose: () => void;
}

export function AuthModal({ onClose }: Props) {
  const [mode, setMode]           = useState<"login" | "signup">("login");
  const [name, setName]           = useState("");
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [showPw, setShowPw]       = useState(false);
  const [loading, setLoading]     = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent]   = useState(false);
  const setAuth = useStore((s) => s.setAuth);

  const submitForgot = async () => {
    if (!forgotEmail) return;
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { email: forgotEmail });
      setForgotSent(true);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const submit = async () => {
    if (!email || !password) return;
    setLoading(true);
    try {
      if (mode === "signup") {
  await authApi.signup({ name, email, password });
  toast.success("Account created! Check your email to verify before signing in.");
  setMode("login");  // switch to login tab
  setPassword("");
  return;
}
const res = await authApi.login({ email, password });
setAuth(res.data.user);
toast.success("Welcome back!");
onClose();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 24, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.5, ease }}
        className="fixed inset-x-4 top-[10vh] z-50 mx-auto max-w-sm"
      >
        <div className="glass-strong rounded-3xl p-7 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7)]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 size-8 rounded-full glass flex items-center justify-center hover:bg-white/10"
          >
            <X className="size-3.5" />
          </button>

          {/* ── Forgot password flow ── */}
          {forgotMode ? (
            forgotSent ? (
              <div className="text-center py-4">
                <div className="text-3xl mb-4">✉️</div>
                <h2 className="font-display italic text-2xl mb-2">Check your inbox.</h2>
                <p className="text-foreground/50 text-sm mb-6">
                  If that email exists, a reset link is on its way.
                </p>
                <button
                  onClick={() => { setForgotMode(false); setForgotSent(false); setForgotEmail(""); }}
                  className="text-xs text-foreground/40 hover:text-foreground/70 transition-colors"
                >
                  ← Back to sign in
                </button>
              </div>
            ) : (
              <div>
                <div className="font-mono-eco text-[9px] tracking-[0.4em] uppercase text-secondary mb-2">
                  ◦ EchoMap
                </div>
                <h2 className="font-display italic text-3xl mb-1">Reset password.</h2>
                <p className="text-xs text-foreground/45 mb-7">We'll send a link to your email.</p>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Your email"
                  onKeyDown={(e) => e.key === "Enter" && submitForgot()}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors"
                />
                <button
                  onClick={submitForgot}
                  disabled={loading || !forgotEmail}
                  className="mt-4 w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 disabled:opacity-40 shadow-[0_8px_30px_-8px_var(--color-primary)] hover:scale-[1.01] transition-all"
                >
                  {loading ? <Loader2 className="size-4 animate-spin" /> : "Send reset link"}
                </button>
                <button
                  onClick={() => setForgotMode(false)}
                  className="mt-4 w-full text-center text-xs text-foreground/40 hover:text-foreground/70 transition-colors"
                >
                  ← Back to sign in
                </button>
              </div>
            )
          ) : (
            /* ── Normal login / signup flow ── */
            <>
              <div className="font-mono-eco text-[9px] tracking-[0.4em] uppercase text-secondary mb-2">
                ◦ EchoMap
              </div>
              <h2 className="font-display italic text-3xl mb-1">
                {mode === "login" ? "Welcome back." : "Begin your archive."}
              </h2>
              <p className="text-xs text-foreground/45 mb-7">
                {mode === "login"
                  ? "Your memories are waiting."
                  : "Your first pin takes ten seconds."}
              </p>

              <div className="space-y-3">
                {mode === "signup" && (
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors"
                  />
                )}
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors"
                />
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    onKeyDown={(e) => e.key === "Enter" && submit()}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-11 text-sm placeholder:text-foreground/30 focus:border-primary/50 outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/70"
                  >
                    {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => setForgotMode(true)}
                  className="text-right w-full text-[11px] text-foreground/35 hover:text-foreground/60 transition-colors mt-2"
                >
                  Forgot password?
                </button>
              )}

              <button
                onClick={submit}
                disabled={loading || !email || !password}
                className="mt-5 w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 disabled:opacity-40 shadow-[0_8px_30px_-8px_var(--color-primary)] hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : mode === "login" ? (
                  "Sign in"
                ) : (
                  "Create account"
                )}
              </button>

              <button
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="mt-4 w-full text-center text-xs text-foreground/40 hover:text-foreground/70 transition-colors"
              >
                {mode === "login"
                  ? "No account? Create one →"
                  : "Already have one? Sign in →"}
              </button>
            </>
          )}
        </div>
      </motion.div>
    </>
  );
}