import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
});

function Privacy() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">

        {/* Back */}
        <Link to="/" className="inline-flex items-center gap-2 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/40 hover:text-primary transition-colors mb-16">
          <ArrowLeft className="size-3" /> EchoMap
        </Link>

        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="size-2 rounded-full bg-primary pin-glow" />
            <span className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary">Privacy Policy</span>
          </div>
          <h1 className="font-display italic text-5xl md:text-6xl leading-[1.05] mb-6">
            Your memories belong to you.
          </h1>
          <p className="text-foreground/50 text-sm">Last updated: June 2026</p>
        </div>

        {/* Content */}
        <div className="space-y-12 text-foreground/70 leading-relaxed">

          <Section title="What we collect">
            <p>When you create an account, we collect your name, email address, and a hashed version of your password. We never store your password in plain text.</p>
            <p className="mt-4">When you create a memory, we store the title, body text, date, geographic coordinates, place name, category, and any images you choose to attach.</p>
          </Section>

          <Section title="How your images are stored">
            <p>Images are uploaded to Cloudinary, a cloud storage provider. We store images using authenticated delivery — meaning they are not publicly accessible by URL. Every image URL we serve is a signed, time-limited link that expires within one hour.</p>
            <p className="mt-4">We use randomised, non-descriptive filenames for all uploads so that image names carry no information about you or your memories.</p>
          </Section>

          <Section title="What we do not do">
            <ul className="space-y-2 mt-2">
              {[
                "We do not sell your data to third parties.",
                "We do not run advertising of any kind.",
                "We do not use your memories to train AI models.",
                "We do not share your location data with anyone.",
                "We do not track you across other websites.",
              ].map(item => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Authentication & sessions">
            <p>Authentication is handled via secure, HTTP-only cookies containing a signed JWT token. This means your session token is never accessible to JavaScript running in the browser, protecting you against cross-site scripting attacks.</p>
          </Section>

          <Section title="Shared memories">
            <p>When you choose to share a memory using the Share feature, a unique token is generated. Anyone with this link can view that specific memory. You can stop sharing at any time by deleting the memory.</p>
          </Section>

          <Section title="Data deletion">
            <p>Deleting a memory permanently removes it from our database and deletes the associated image from Cloudinary. Deleting your account removes all your memories and account data. We do not retain deleted data.</p>
          </Section>

          <Section title="Contact">
            <p>Questions about your privacy? Reach us at <a href="mailto:kushucon@gmail.com" className="text-primary hover:underline">kushucon@gmail.com</a></p>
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