import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import { AmbientField } from "@/components/landing/AmbientField";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

function Contact() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">

        <Link to="/" className="inline-flex items-center gap-2 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/40 hover:text-primary transition-colors mb-16">
          <ArrowLeft className="size-3" /> EchoMap
        </Link>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="size-2 rounded-full bg-primary pin-glow" />
            <span className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary">Contact</span>
          </div>
          <h1 className="font-display italic text-5xl md:text-6xl leading-[1.05] mb-6">
            We're listening.
          </h1>
          <p className="text-foreground/55 text-lg leading-relaxed max-w-lg">
            EchoMap is a small, independent project built with care. We read every message and respond to every question.
          </p>
        </div>

        {/* Contact card */}
        <div className="glass rounded-3xl p-8 mb-10 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-primary/10 blur-[80px]" />
          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="size-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                <Mail className="size-5 text-primary" />
              </div>
              <div>
                <div className="font-medium text-foreground">Email us</div>
                <div className="font-mono-eco text-[10px] uppercase tracking-[0.2em] text-foreground/40 mt-0.5">Always open</div>
              </div>
            </div>
            <a
              href="mailto:kushucon@gmail.com"
              className="font-display italic text-2xl text-primary hover:text-primary/80 transition-colors"
            >
              kushucon@gmail.com
            </a>
            <p className="text-sm text-foreground/45 mt-4 leading-relaxed">
              For bug reports, feature requests, privacy questions, or just to tell us about a memory the app helped you keep.
            </p>
          </div>
        </div>

        {/* What we're working on */}
        <div className="glass rounded-3xl p-8 mb-10">
          <div className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary mb-6">◦ What we're building</div>
          <h2 className="font-display italic text-3xl mb-5">Continuously improving.</h2>
          <p className="text-foreground/60 leading-relaxed mb-6">
            EchoMap is actively developed. We ship improvements regularly based on what users tell us matters. Here's what we're focused on right now:
          </p>
          <ul className="space-y-4">
            {[
              { item: "Multiple images per memory — drop several frames from one moment", done: true },
              { item: "Camera capture with automatic location detection", done: true },
              { item: "Anniversary push notifications — relive memories on their date", done: true },
              { item: "Shared memory links — send a pin to anyone", done: true },
              { item: "R2 image storage — full data sovereignty, no third-party visibility", done: false },
              { item: "Offline mode — memories accessible without signal", done: false },
              { item: "Export your atlas — take your memories with you", done: false },
            ].map(({ item, done }) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <span className={`mt-1 size-2 rounded-full shrink-0 ${done ? "bg-primary pin-glow" : "bg-foreground/20"}`} />
                <span className={done ? "text-foreground/70" : "text-foreground/35"}>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Built by */}
        <div className="glass rounded-3xl p-8 relative overflow-hidden">
          <AmbientField count={8} />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="size-4 text-primary" />
              <span className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary">Built from</span>
            </div>
            <h2 className="font-display italic text-2xl mb-4">Jaipur, India</h2>
            <p className="text-foreground/55 text-sm leading-relaxed">
              EchoMap is an independent project. It's built by someone who believes that the places we've been are as important as the people we've become. Every feature is built with that conviction.
            </p>
            <p className="text-foreground/40 text-sm leading-relaxed mt-4">
              If you've found something broken, something missing, or something we got right — we want to hear it.
            </p>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border font-mono-eco text-[9px] uppercase tracking-[0.3em] text-foreground/25">
          EchoMap — Made for the keepers of moments
        </div>
      </div>
    </div>
  );
}