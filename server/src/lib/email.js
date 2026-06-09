import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.EMAIL_FROM || "EchoMap <noreply@yourdomain.com>";
const APP_URL = process.env.FRONTEND_URL || "http://localhost:5173";

export async function sendVerificationEmail(email, token) {
  const link = `${APP_URL}/verify-email?token=${token}`;
  await resend.emails.send({
    from: FROM,
    to: email,
    subject: "Verify your EchoMap account",
    html: `
      <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;padding:32px;background:#0f0c1e;color:#f0f0f8;border-radius:16px">
        <h2 style="font-style:italic;margin-bottom:8px">EchoMap</h2>
        <p style="color:rgba(240,240,248,0.6);font-size:13px;margin-bottom:32px">Your living atlas awaits.</p>
        <p style="margin-bottom:24px">Click below to verify your email address. This link expires in <strong>24 hours</strong>.</p>
        <a href="${link}" style="display:inline-block;padding:14px 28px;background:#f0a500;color:#0f0c1e;border-radius:999px;font-weight:600;text-decoration:none">
          Verify Email
        </a>
        <p style="margin-top:32px;font-size:12px;color:rgba(240,240,248,0.35)">If you didn't create an account, ignore this email.</p>
      </div>`,
  });
}

export async function sendPasswordResetEmail(email, token) {
  const link = `${APP_URL}/reset-password?token=${token}`;
  await resend.emails.send({
    from: FROM,
    to: email,
    subject: "Reset your EchoMap password",
    html: `
      <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;padding:32px;background:#0f0c1e;color:#f0f0f8;border-radius:16px">
        <h2 style="font-style:italic;margin-bottom:8px">EchoMap</h2>
        <p style="color:rgba(240,240,248,0.6);font-size:13px;margin-bottom:32px">Password reset request.</p>
        <p style="margin-bottom:24px">Click below to reset your password. This link expires in <strong>1 hour</strong>.</p>
        <a href="${link}" style="display:inline-block;padding:14px 28px;background:#f0a500;color:#0f0c1e;border-radius:999px;font-weight:600;text-decoration:none">
          Reset Password
        </a>
        <p style="margin-top:32px;font-size:12px;color:rgba(240,240,248,0.35)">If you didn't request this, ignore this email.</p>
      </div>`,
  });
}