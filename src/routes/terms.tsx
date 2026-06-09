import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/terms")({
  component: Terms,
});

function Terms() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">

        <Link to="/" className="inline-flex items-center gap-2 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/40 hover:text-primary transition-colors mb-16">
          <ArrowLeft className="size-3" /> EchoMap
        </Link>

        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="size-2 rounded-full bg-primary pin-glow" />
            <span className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary">Terms of Service</span>
          </div>
          <h1 className="font-display italic text-5xl md:text-6xl leading-[1.05] mb-6">
            Simple rules for a honest place.
          </h1>
          <p className="text-foreground/50 text-sm">Last updated: June 2026</p>
        </div>

        <div className="space-y-12 text-foreground/70 leading-relaxed">

          <Section title="Acceptance">
            <p>By using EchoMap, you agree to these terms. If you do not agree, please do not use the service.</p>
          </Section>

          <Section title="Your account">
            <p>You are responsible for maintaining the security of your account. Use a strong password. Do not share your credentials. You are responsible for all activity that occurs under your account.</p>
            <p className="mt-4">You must be at least 13 years old to use EchoMap.</p>
          </Section>

          <Section title="Your content">
            <p>You own everything you create on EchoMap — your memories, your words, your images. We claim no ownership over your content.</p>
            <p className="mt-4">By uploading content, you grant EchoMap a limited licence to store and serve that content solely for the purpose of providing the service to you.</p>
          </Section>

          <Section title="Acceptable use">
            <p>You agree not to use EchoMap to:</p>
            <ul className="space-y-2 mt-3">
              {[
                "Upload content that is illegal, harmful, or violates the rights of others.",
                "Harass, threaten, or abuse other users.",
                "Attempt to access other users' private memories or accounts.",
                "Use the service to distribute spam or malicious content.",
                "Reverse-engineer or attempt to compromise the security of the platform.",
              ].map(item => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Shared links">
            <p>When you generate a shareable link for a memory, that link is publicly accessible to anyone who has it. You are responsible for what you share and with whom.</p>
          </Section>

          <Section title="Service availability">
            <p>We aim to keep EchoMap available and reliable, but we cannot guarantee uptime. The service is provided as-is. We are not liable for any loss of data or interruption of service.</p>
          </Section>

          <Section title="Termination">
            <p>You may delete your account at any time. We reserve the right to suspend or terminate accounts that violate these terms.</p>
          </Section>

          <Section title="Changes">
            <p>We may update these terms from time to time. We will notify users of significant changes via email. Continued use of the service constitutes acceptance of updated terms.</p>
          </Section>

          <Section title="Contact">
            <p>Questions? <a href="mailto:kushucon@gmail.com" className="text-primary hover:underline">kushucon@gmail.com</a></p>
          </Section>
        </div>

        <div className="mt-20 pt-8 border-t border-border font-mono-eco text-[9px] uppercase tracking-[0.3em] text-foreground/25">
          EchoMap — Made for the keepers of moments
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display italic text-2xl text-foreground mb-4">{title}</h2>
      {children}
    </div>
  );
}