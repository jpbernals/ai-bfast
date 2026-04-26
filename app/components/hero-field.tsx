export const HeroField = () => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(179,136,255,0.35) 0%, transparent 55%), radial-gradient(ellipse 70% 80% at 20% 80%, rgba(255,126,182,0.28) 0%, transparent 50%), radial-gradient(ellipse 60% 50% at 90% 90%, rgba(109,213,255,0.30) 0%, transparent 50%), linear-gradient(180deg, #05080f 0%, #0a1020 60%, #060912 100%)",
      }}
    />

    <div
      className="grid-bg"
      style={{
        position: "absolute",
        inset: 0,
        maskImage: "radial-gradient(ellipse 90% 70% at 50% 50%, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 50%, black 30%, transparent 80%)",
        opacity: 0.6,
      }}
    />

    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="horizon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,126,182,0)" />
          <stop offset="30%" stopColor="rgba(255,126,182,0.6)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="70%" stopColor="rgba(109,213,255,0.6)" />
          <stop offset="100%" stopColor="rgba(109,213,255,0)" />
        </linearGradient>
        <linearGradient id="sunfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd6e8" />
          <stop offset="35%" stopColor="#ff7eb6" />
          <stop offset="70%" stopColor="#b388ff" />
          <stop offset="100%" stopColor="#6dd5ff" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5">
          <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <filter id="blur1">
          <feGaussianBlur stdDeviation="40" />
        </filter>
      </defs>

      <circle cx="1100" cy="520" r="260" fill="url(#glow)" filter="url(#blur1)" />
      <circle cx="1100" cy="520" r="170" fill="url(#sunfill)" />
      <line x1="0" y1="520" x2="1600" y2="520" stroke="url(#horizon)" strokeWidth="2" />

      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x="930" y={460 + i * 22} width="340" height="2" fill="rgba(5,8,15,0.7)" />
      ))}

      <ellipse
        cx="280"
        cy="180"
        rx="320"
        ry="80"
        fill="rgba(179,136,255,0.25)"
        filter="url(#blur1)"
        transform="rotate(-12 280 180)"
      />
    </svg>

    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
        opacity: 0.18,
        mixBlendMode: "overlay",
      }}
    />

    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 240,
        background: "linear-gradient(180deg, transparent 0%, var(--bg) 100%)",
      }}
    />
  </div>
);
