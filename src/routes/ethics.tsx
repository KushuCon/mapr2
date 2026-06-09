import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/ethics")({
  component: Ethics,
});

function Ethics() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">

        <Link to="/" className="inline-flex items-center gap-2 font-mono-eco text-[10px] uppercase tracking-[0.3em] text-foreground/40 hover:text-primary transition-colors mb-16">
          <ArrowLeft className="size-3" /> EchoMap
        </Link>

        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="size-2 rounded-full bg-primary pin-glow" />
            <span className="font-mono-eco text-[10px] uppercase tracking-[0.4em] text-secondary">Ethics</span>
          </div>
          <h1 className="font-display italic text-5xl md:text-6xl leading-[1.05] mb-6">
            How we think about what we're building.
          </h1>
          <p className="text-foreground/50 text-sm">Our commitments, plainly stated.</p>
        </div>

        <div className="space-y-12 text-foreground/70 leading-relaxed">

          <Section title="Memory is intimate">
            <p>People use EchoMap to store some of the most personal moments of their lives — places that shaped them, people they loved, seasons they can't get back. We take that seriously. Every decision we make about how the product works is filtered through the question: does this respect the intimacy of what users are trusting us with?</p>
          </Section>

          <Section title="No advertising, ever">
            <p>EchoMap does not run advertisements. We do not allow advertisers to target users. We do not build profiles for third-party use. The product exists to serve users, not to monetise their attention.</p>
          </Section>

          <Section title="Your data is not our product">
            <p>We do not sell user data. We do not share it with data brokers. We do not use the content of your memories — your words, your images, your locations — for any purpose other than providing the service to you.</p>
          </Section>

          <Section title="AI and your content">
            <p>We do not use your memories to train AI or machine learning models. Your content will never be used to improve a product you did not consent to participate in.</p>
          </Section>

          <Section title="Security as a baseline">
            <p>We treat security as a minimum requirement, not a feature. Passwords are hashed. Sessions use HTTP-only cookies. Images are served via signed, expiring URLs. We are continuously working to improve our security posture.</p>
          </Section>

          <Section title="Honest about what we are">
            <p>EchoMap is a small, independent product. We are not a large corporation. We make mistakes and we fix them. We will always be transparent when something goes wrong that affects users.</p>
          </Section>

          <Section title="The right to be forgotten">
            <p>Deleting your account means your data is gone. Not archived. Not "soft-deleted and retained for analytics". Gone. We believe you should have complete control over whether your history exists on our servers.</p>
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