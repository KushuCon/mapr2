import { useMemo } from "react";

type Pin = { top: string; left: string; size: number; color: "primary" | "secondary" | "accent"; delay: number; dur: number };

const seeded = (n: number) => {
  // deterministic pseudo-random so SSR matches client
  const x = Math.sin(n * 9999) * 10000;
  return x - Math.floor(x);
};

export function AmbientField({ count = 28 }: { count?: number }) {
  const pins = useMemo<Pin[]>(() => {
    return Array.from({ length: count }).map((_, i) => {
      const r = seeded(i + 1);
      const r2 = seeded(i + 99);
      const colorPick = seeded(i + 7);
      return {
        top: `${(seeded(i + 31) * 100).toFixed(2)}%`,
        left: `${(seeded(i + 53) * 100).toFixed(2)}%`,
        size: r < 0.7 ? 3 : r < 0.92 ? 5 : 7,
        color: colorPick < 0.7 ? "primary" : colorPick < 0.92 ? "secondary" : "accent",
        delay: r2 * 6,
        dur: 4 + seeded(i + 11) * 5,
      };
    });
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pins.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${
            p.color === "primary"
              ? "bg-primary pin-glow"
              : p.color === "secondary"
                ? "bg-secondary teal-glow"
                : "bg-accent"
          }`}
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animation: `twinkle ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}