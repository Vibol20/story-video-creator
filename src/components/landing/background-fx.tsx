"use client";

export function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Gradient blobs */}
      <div className="animate-float-slow absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/25 blur-[110px]" />
      <div className="animate-float-slower absolute right-[-10rem] top-40 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[130px]" />
      <div className="animate-float-slow absolute left-1/3 bottom-[-8rem] h-96 w-96 rounded-full bg-secondary/20 blur-[120px]" />

      {/* Floating particles */}
      <div className="absolute inset-0">
        {particlePositions.map((p, i) => (
          <span
            key={i}
            className="absolute block rounded-full bg-white/40 animate-float-slow"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
    </div>
  );
}

const particlePositions = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 2 + (i % 3),
  duration: 6 + (i % 5),
  delay: (i % 4) * 0.6,
  opacity: 0.2 + (i % 3) * 0.15,
}));
