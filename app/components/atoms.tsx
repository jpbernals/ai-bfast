import type { CSSProperties, ReactNode } from "react";

export const Mark = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="mark-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="50%" stopColor="#6dd5ff" />
        <stop offset="100%" stopColor="#b388ff" />
      </linearGradient>
    </defs>
    <line x1="3" y1="22" x2="29" y2="22" stroke="url(#mark-grad)" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="16" cy="22" r="7.5" fill="url(#mark-grad)" />
    <line x1="16" y1="6" x2="16" y2="9" stroke="#6dd5ff" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="6" y1="9" x2="8.5" y2="11.5" stroke="#6dd5ff" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
    <line x1="26" y1="9" x2="23.5" y2="11.5" stroke="#b388ff" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
  </svg>
);

export const Wordmark = ({ size = 20, sub = true }: { size?: number; sub?: boolean }) => (
  <div style={{ display: "inline-flex", flexDirection: "column", gap: 4, lineHeight: 1 }}>
    <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.5 }}>
      <Mark size={size * 1.1} />
      <span className="wordmark" style={{ fontSize: size, color: "var(--ink)" }}>
        Breakfast<span style={{ color: "var(--ink-3)", fontWeight: 400 }}>.ai</span>
      </span>
    </div>
    {sub && (
      <span className="eyebrow" style={{ marginLeft: size * 1.7, fontSize: 10 }}>
        Miami · The Moore
      </span>
    )}
  </div>
);

export const VerticalChip = ({
  name,
  color,
  active = false,
}: {
  name: string;
  color: string;
  active?: boolean;
}) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-geist-mono)",
      fontSize: 11,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      color: active ? color : "var(--ink-3)",
      fontWeight: 400,
    }}
  >
    <span
      style={{
        width: 6,
        height: 6,
        borderRadius: 999,
        background: active ? color : "var(--glass-bd)",
        boxShadow: active ? `0 0 12px ${color}` : "none",
      }}
    />
    {name}
  </span>
);

type ButtonKind = "primary" | "accent" | "ghost";

export const Button = ({
  children,
  kind = "primary",
  href,
  type,
  style,
}: {
  children: ReactNode;
  kind?: ButtonKind;
  href?: string;
  type?: "button" | "submit" | "reset";
  style?: CSSProperties;
}) => {
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    padding: "12px 20px",
    fontFamily: "var(--font-geist-mono)",
    fontSize: 12,
    letterSpacing: "0.02em",
    fontWeight: 500,
    border: "1px solid",
    borderRadius: 999,
    cursor: "pointer",
    textDecoration: "none",
    transition: "transform .12s ease, background .2s, border-color .2s",
    whiteSpace: "nowrap",
  };
  const variants: Record<ButtonKind, CSSProperties> = {
    primary: {
      background: "var(--ink)",
      color: "var(--bg)",
      borderColor: "var(--ink)",
    },
    accent: {
      background: "linear-gradient(180deg, #ffffff 0%, #6dd5ff 100%)",
      color: "var(--bg)",
      borderColor: "rgba(255,255,255,0.4)",
      boxShadow: "0 0 32px rgba(109,213,255,0.3)",
    },
    ghost: {
      background: "var(--glass)",
      color: "var(--ink)",
      borderColor: "var(--glass-bd)",
      backdropFilter: "blur(12px)",
    },
  };
  const merged: CSSProperties = { ...base, ...variants[kind], ...style };

  if (href) {
    return (
      <a href={href} style={merged}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} style={merged}>
      {children}
    </button>
  );
};

export const Section = ({
  idx,
  eyebrow,
  children,
  style,
  id,
}: {
  idx?: string;
  eyebrow?: string;
  children: ReactNode;
  style?: CSSProperties;
  id?: string;
}) => (
  <section
    id={id}
    style={{
      padding: "120px 64px",
      borderTop: "1px solid var(--glass-bd)",
      position: "relative",
      ...style,
    }}
  >
    {(idx || eyebrow) && (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 64,
        }}
      >
        <span className="eyebrow eyebrow-accent">{eyebrow}</span>
        {idx && <span className="eyebrow">§ {idx}</span>}
      </div>
    )}
    {children}
  </section>
);
