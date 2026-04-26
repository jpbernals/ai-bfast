import { Button, Section, VerticalChip, Wordmark } from "./atoms";
import { HeroField } from "./hero-field";
import {
  FORMAT_BLOCKS,
  SCHEDULE_ROWS,
  SPONSORS,
  VERTICALS,
  WHO_ROWS,
  type ScheduleRow as ScheduleRowT,
  type Vertical,
} from "./content";

const verticalById = (id: string): Vertical =>
  VERTICALS.find((v) => v.id === id) ?? VERTICALS[0];

/* ========== HERO ========== */
export const Hero = ({ vertical }: { vertical: string }) => {
  const v = verticalById(vertical);
  return (
    <section
      className="hero"
      style={{
        position: "relative",
        minHeight: 920,
        padding: "28px 64px 0",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      <HeroField />

      <div
        className="hero-nav-row"
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Wordmark size={20} sub />
        <div
          className="glass hero-nav"
          style={{ display: "flex", gap: 4, padding: 6, borderRadius: 999 }}
        >
          {["Schedule", "Format", "Venue", "Apply"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: 11,
                letterSpacing: "0.02em",
                textDecoration: "none",
                color: "var(--ink-2)",
                padding: "8px 14px",
                borderRadius: 999,
              }}
            >
              {l}
            </a>
          ))}
        </div>
        <Button kind="ghost" href="#apply" style={{ padding: "10px 18px" }}>
          Request invite ↗
        </Button>
      </div>

      <div
        className="glass hero-meta-row"
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: 56,
          padding: "14px 24px",
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 920,
        }}
      >
        <span className="eyebrow">
          <span style={{ color: v.color, fontWeight: 500 }}>● Live</span> · Edition III
        </span>
        <span className="eyebrow">Bi-weekly · 8:00 AM</span>
        <span className="eyebrow">Miami Design District</span>
      </div>

      <div style={{ position: "relative", zIndex: 2, marginTop: 96, maxWidth: 1400 }}>
        <h1
          className="display hero-headline"
          style={{ fontSize: "clamp(64px, 8.4vw, 152px)", margin: 0, color: "var(--ink)" }}
        >
          The breakfast<br />
          for people <span className="chrome">actually</span><br />
          shipping AI<br />
          <span style={{ color: "var(--ink-3)", fontStyle: "normal" }}>in Miami.</span>
        </h1>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: 64,
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: 64,
          alignItems: "end",
          paddingBottom: 80,
        }}
      >
        <p
          style={{
            fontSize: 18,
            lineHeight: 1.5,
            margin: 0,
            maxWidth: 580,
            color: "var(--ink-2)",
            textWrap: "pretty",
          }}
        >
          A closed, bi-weekly working breakfast at{" "}
          <span style={{ color: "var(--ink)" }}>The Moore</span> — one operator, one room, one
          vertical at a time. Real systems in production. Real numbers. No keynote theater.
        </p>

        <div
          style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-end" }}
        >
          <div className="hero-cta-row" style={{ display: "flex", gap: 12 }}>
            <Button kind="accent" href="#apply">Request an invite →</Button>
            <Button kind="ghost" href="#schedule">See schedule</Button>
          </div>
          <div className="eyebrow">42 seats · Reviewed in 48 hours</div>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: 24,
          paddingBottom: 32,
          borderTop: "1px solid var(--glass-bd)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 32,
          flexWrap: "wrap",
        }}
      >
        <span className="eyebrow">Rotating verticals →</span>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          {VERTICALS.map((x) => (
            <VerticalChip key={x.id} name={x.name} color={x.color} active={x.id === vertical} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ========== NEXT EVENT ========== */
const Row = ({ k, v, last }: { k: string; v: string; last?: boolean }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      gap: 16,
      padding: "10px 0",
      borderBottom: last ? "none" : "1px solid var(--glass-bd)",
      fontSize: 12,
    }}
  >
    <span
      style={{
        color: "var(--ink-3)",
        fontFamily: "var(--font-geist-mono)",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
      }}
    >
      {k}
    </span>
    <span style={{ color: "var(--ink)", textAlign: "right" }}>{v}</span>
  </div>
);

export const NextEvent = ({ vertical }: { vertical: string }) => {
  const v = verticalById(vertical);
  return (
    <Section idx="01" eyebrow="The Next Edition">
      <div
        className="glass"
        style={{
          padding: 56,
          display: "grid",
          gridTemplateColumns: "200px 1fr 300px",
          gap: 56,
          alignItems: "start",
        }}
      >
        <div>
          <div
            className="display next-date"
            style={{
              fontSize: 96,
              color: v.color,
              lineHeight: 0.9,
              textShadow: `0 0 40px ${v.color}40`,
            }}
          >
            {v.date}
          </div>
          <div className="eyebrow" style={{ marginTop: 14, color: "var(--ink-2)" }}>
            {v.month} · Thursday
          </div>
          <div className="eyebrow" style={{ marginTop: 4 }}>2026</div>
        </div>

        <div>
          <VerticalChip name={v.name} color={v.color} active />
          <h2
            className="display"
            style={{
              fontSize: 48,
              margin: "20px 0 0",
              maxWidth: 720,
              textWrap: "balance",
              color: "var(--ink)",
            }}
          >
            {v.headline}
          </h2>
          <p
            style={{
              marginTop: 20,
              fontSize: 15,
              lineHeight: 1.55,
              color: "var(--ink-2)",
              maxWidth: 600,
            }}
          >
            {v.dek}
          </p>

          <div style={{ marginTop: 36, display: "flex", gap: 32, flexWrap: "wrap" }}>
            {v.speakers.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, rgba(180,210,255,0.2), rgba(109,213,255,0.1))",
                    border: "1px solid var(--glass-bd-2)",
                    display: "grid",
                    placeItems: "center",
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: 13,
                    color: "var(--ink-2)",
                  }}
                >
                  {s.initials}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>{s.name}</div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--ink-3)",
                      marginTop: 2,
                      fontFamily: "var(--font-geist-mono)",
                    }}
                  >
                    {s.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "var(--bg-2)",
            border: "1px solid var(--glass-bd)",
            padding: 24,
            borderRadius: "var(--r-md)",
          }}
        >
          <div className="eyebrow eyebrow-accent">Logistics</div>
          <Row k="Time" v="8:00 — 10:00" />
          <Row k="Venue" v="The Moore" />
          <Row k="Address" v="4040 NE 2nd Ave" />
          <Row k="Capacity" v="42 seats" />
          <Row k="Format" v="Fireside + roundtable" />
          <Row k="Press" v="Off-record" last />
          <div style={{ marginTop: 20 }}>
            <Button kind="accent" href="#apply" style={{ width: "100%", justifyContent: "center" }}>
              Apply for this seat →
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};

/* ========== SCHEDULE ========== */
const ScheduleRow = ({ date, month, vertical, title, host, status }: ScheduleRowT) => {
  const v = verticalById(vertical);
  const statusColor =
    status === "open" ? v.color : status === "waitlist" ? "var(--ink-2)" : "var(--ink-4)";
  const statusLabel =
    status === "open" ? "● Apply" : status === "waitlist" ? "○ Waitlist" : "— Closed";
  return (
    <div
      className="schedule-row"
      style={{
        display: "grid",
        gridTemplateColumns: "120px 200px 1fr 220px 130px",
        gap: 24,
        alignItems: "center",
        padding: "26px 0",
        borderBottom: "1px solid var(--glass-bd)",
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span className="display" style={{ fontSize: 32, color: "var(--ink)" }}>
          {date}
        </span>
        <span className="eyebrow">{month}</span>
      </div>
      <VerticalChip name={v.name} color={v.color} active />
      <div style={{ fontSize: 16, lineHeight: 1.4, color: "var(--ink)" }}>{title}</div>
      <div
        style={{ fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--font-geist-mono)" }}
      >
        {host}
      </div>
      <div style={{ textAlign: "right" }}>
        <span
          style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: 11,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: statusColor,
          }}
        >
          {statusLabel}
        </span>
      </div>
    </div>
  );
};

export const Schedule = () => (
  <Section id="schedule" idx="02" eyebrow="The Standing Schedule">
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 64,
        marginBottom: 56,
        alignItems: "end",
      }}
    >
      <h2
        className="display"
        style={{ fontSize: 64, margin: 0, maxWidth: 720, textWrap: "balance" }}
      >
        Every other Thursday.<br />
        <span className="chrome">One vertical.</span> The same room.
      </h2>
      <p
        style={{
          fontSize: 15,
          lineHeight: 1.55,
          color: "var(--ink-2)",
          margin: 0,
          maxWidth: 460,
        }}
      >
        We rotate through five verticals on a ten-week cycle, then start again. You apply once;
        you're in the room when your industry comes around — and welcome at adjacent ones if
        there's space.
      </p>
    </div>

    <div style={{ borderTop: "1px solid var(--glass-bd)" }}>
      {SCHEDULE_ROWS.map((row, i) => (
        <ScheduleRow key={i} {...row} />
      ))}
    </div>
  </Section>
);

/* ========== FORMAT ========== */
const Takeaway = ({ n, title, desc }: { n: string; title: string; desc: string }) => (
  <div>
    <span className="eyebrow">{n}</span>
    <div className="display" style={{ fontSize: 22, margin: "10px 0 8px", color: "var(--ink)" }}>
      {title}
    </div>
    <p style={{ fontSize: 13, lineHeight: 1.55, color: "var(--ink-2)", margin: 0 }}>{desc}</p>
  </div>
);

export const Format = ({ vertical }: { vertical: string }) => {
  const v = verticalById(vertical);
  const ceoBlock = FORMAT_BLOCKS.find((b) => b.anchor === "ceo")!;
  const expertBlock = FORMAT_BLOCKS.find((b) => b.anchor === "expert")!;
  const demoBlock = FORMAT_BLOCKS.find((b) => b.anchor === "demo")!;
  const otherBlocks = FORMAT_BLOCKS.filter((b) => !b.anchor);

  return (
    <Section id="format" idx="03" eyebrow="The Format">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          marginBottom: 56,
        }}
      >
        <h2 className="display" style={{ fontSize: 64, margin: 0, textWrap: "balance" }}>
          Two hours.<br />Three anchors.<br />
          <span className="chrome">Real numbers.</span>
        </h2>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.55,
            color: "var(--ink-2)",
            margin: 0,
            maxWidth: 480,
            alignSelf: "end",
          }}
        >
          Every breakfast is built around three anchors: a sitting CEO on the record, a working
          AI expert framing what's actually deployable, and a single operator showing one
          production system with quantified ROI. Everything else exists to surface friction,
          vendors, and intros — fast.
        </p>
      </div>

      <div
        className="anchor-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
          marginBottom: 16,
        }}
      >
        <div
          className="glass anchor-card"
          style={{
            padding: 32,
            borderColor: `${v.color}40`,
            background: `linear-gradient(135deg, ${v.color}10, var(--glass) 60%)`,
          }}
        >
          <div style={{ marginBottom: 16 }}>
            <span className="eyebrow" style={{ color: v.color, fontWeight: 500 }}>
              ● Anchor I · {ceoBlock.time}
            </span>
          </div>
          <h3 className="display" style={{ fontSize: 30, margin: 0, color: "var(--ink)" }}>
            CEO Fireside
          </h3>
          <p style={{ marginTop: 12, fontSize: 13, lineHeight: 1.55, color: "var(--ink-2)" }}>
            {ceoBlock.desc}
          </p>
          <div
            className="anchor-footer"
            style={{ marginTop: 20, paddingTop: 14, borderTop: "1px solid var(--glass-bd)" }}
          >
            <div style={{ fontSize: 12, color: "var(--ink)" }}>CEO · TBA</div>
            <div
              style={{
                fontSize: 11,
                color: "var(--ink-3)",
                fontFamily: "var(--font-geist-mono)",
                marginTop: 2,
              }}
            >
              {v.ceo_firm}
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: "var(--font-geist-mono)",
                fontSize: 10,
                color: "var(--ink-3)",
              }}
            >
              CEO_ONLY · NO_PROXIES
            </div>
          </div>
        </div>

        <div
          className="glass anchor-card"
          style={{
            padding: 32,
            borderColor: "rgba(179,136,255,0.25)",
            background: "linear-gradient(135deg, rgba(179, 136, 255, 0.10), var(--glass) 60%)",
          }}
        >
          <div style={{ marginBottom: 16 }}>
            <span className="eyebrow" style={{ color: "var(--accent-2)", fontWeight: 500 }}>
              ● Anchor II · {expertBlock.time}
            </span>
          </div>
          <h3 className="display" style={{ fontSize: 30, margin: 0, color: "var(--ink)" }}>
            AI Expert Brief
          </h3>
          <p style={{ marginTop: 12, fontSize: 13, lineHeight: 1.55, color: "var(--ink-2)" }}>
            {expertBlock.desc}
          </p>
          <div
            className="anchor-footer"
            style={{ marginTop: 20, paddingTop: 14, borderTop: "1px solid var(--glass-bd)" }}
          >
            <div style={{ fontSize: 12, color: "var(--ink)" }}>Expert · TBA</div>
            <div
              style={{
                fontSize: 11,
                color: "var(--ink-3)",
                fontFamily: "var(--font-geist-mono)",
                marginTop: 2,
              }}
            >
              Researcher · Founder · Applied AI lead
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: "var(--font-geist-mono)",
                fontSize: 10,
                color: "var(--ink-3)",
              }}
            >
              15 MIN · NO SLIDES OPTIONAL
            </div>
          </div>
        </div>

        <div
          className="glass anchor-card"
          style={{
            padding: 32,
            borderColor: "rgba(109,213,255,0.25)",
            background: "linear-gradient(135deg, rgba(109, 213, 255, 0.10), var(--glass) 60%)",
          }}
        >
          <div style={{ marginBottom: 16 }}>
            <span className="eyebrow eyebrow-accent" style={{ fontWeight: 500 }}>
              ● Anchor III · {demoBlock.time}
            </span>
          </div>
          <h3 className="display" style={{ fontSize: 30, margin: 0, color: "var(--ink)" }}>
            Deploy of the Day
          </h3>
          <p style={{ marginTop: 12, fontSize: 13, lineHeight: 1.55, color: "var(--ink-2)" }}>
            {demoBlock.desc}
          </p>
          <div
            className="anchor-footer"
            style={{ marginTop: 20, paddingTop: 14, borderTop: "1px solid var(--glass-bd)" }}
          >
            <div
              style={{
                fontSize: 11,
                color: "var(--ink-3)",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              REQUIRED: ROI METRIC
              <br />+ ONE FAILURE MODE
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: "var(--font-geist-mono)",
                fontSize: 10,
                color: "var(--accent)",
              }}
            >
              SPONSORABLE SLOT →
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}
      >
        {otherBlocks.map((b, i) => (
          <div key={i} className="glass" style={{ padding: 28 }}>
            <div className="eyebrow eyebrow-accent">{b.time}</div>
            <h3
              className="display"
              style={{ fontSize: 22, margin: "14px 0 10px", color: "var(--ink)" }}
            >
              {b.title}
            </h3>
            <p style={{ fontSize: 13, lineHeight: 1.55, color: "var(--ink-2)", margin: 0 }}>
              {b.desc}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 56,
          paddingTop: 40,
          borderTop: "1px solid var(--glass-bd)",
        }}
      >
        <div className="eyebrow eyebrow-accent" style={{ marginBottom: 24 }}>
          What you leave with
        </div>
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}
        >
          <Takeaway
            n="01"
            title="The Stack handout"
            desc="Printed one-pager: the featured CEO's models, vendors, infra, and headcount. Tangible benchmark for your own deploy."
          />
          <Takeaway
            n="02"
            title="Friction notes"
            desc="Anonymized notes from the off-record blocker round, circulated to attendees only. The honest version of what's hard right now."
          />
          <Takeaway
            n="03"
            title="Two warm intros"
            desc="One ask, one offer posted at the deal-flow board. Concierge intros made before you leave the room — not in a follow-up email three weeks later."
          />
        </div>
      </div>
    </Section>
  );
};

/* ========== WHO ========== */
export const Who = () => (
  <Section idx="04" eyebrow="Who's in the room">
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.3fr",
        gap: 96,
        alignItems: "start",
      }}
    >
      <h2 className="display" style={{ fontSize: 64, margin: 0, textWrap: "balance" }}>
        Forty seats.<br />Curated by hand.
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {WHO_ROWS.map((r, i) => (
          <div
            key={i}
            className="who-row"
            style={{
              display: "grid",
              gridTemplateColumns: "44px 1fr 80px",
              gap: 20,
              alignItems: "baseline",
              padding: "28px 0",
              borderTop: "1px solid var(--glass-bd)",
              borderBottom:
                i === WHO_ROWS.length - 1 ? "1px solid var(--glass-bd)" : "none",
            }}
          >
            <span className="eyebrow">0{i + 1}</span>
            <div>
              <div className="display" style={{ fontSize: 24, color: "var(--ink)" }}>
                {r.title}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: "var(--ink-2)",
                  maxWidth: 540,
                }}
              >
                {r.desc}
              </div>
            </div>
            <div
              className="who-share"
              style={{
                textAlign: "right",
                fontFamily: "var(--font-geist-mono)",
                fontSize: 11,
                color: "var(--accent)",
                letterSpacing: "0.04em",
              }}
            >
              {r.share}
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

/* ========== SPONSORS ========== */
const SponsorLogo = ({ name, mark }: { name: string; mark: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    <div
      style={{
        width: 36,
        height: 36,
        display: "grid",
        placeItems: "center",
        border: "1px solid var(--glass-bd-2)",
        borderRadius: 8,
        background: "linear-gradient(135deg, rgba(214,228,255,0.12), rgba(109,213,255,0.04))",
        fontFamily: "var(--font-geist-mono)",
        fontSize: 13,
        fontWeight: 500,
        color: "var(--ink)",
        letterSpacing: "-0.02em",
      }}
    >
      {mark}
    </div>
    <span
      style={{
        fontFamily: "var(--font-geist-sans)",
        fontSize: 18,
        fontWeight: 500,
        color: "var(--ink)",
        letterSpacing: "-0.02em",
      }}
    >
      {name}
    </span>
  </div>
);

export const Sponsors = () => (
  <Section idx="05" eyebrow="Brought to you by" style={{ padding: "112px 64px" }}>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.4fr",
        gap: 96,
        alignItems: "start",
      }}
    >
      <div>
        <h2 className="display" style={{ fontSize: 56, margin: 0, textWrap: "balance" }}>
          Founded by<br />
          <span className="chrome">three partners</span> who believe Miami needs better signal.
        </h2>
        <p
          style={{
            marginTop: 28,
            fontSize: 15,
            lineHeight: 1.55,
            color: "var(--ink-2)",
            maxWidth: 460,
          }}
        >
          The breakfast is free for accepted operators. Each edition is independently sponsored
          by partners working in the featured vertical — reach out if that's you.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {SPONSORS.map((s, i) => (
          <div
            key={i}
            className="glass sponsor-row"
            style={{
              padding: "28px 32px",
              display: "grid",
              gridTemplateColumns: "240px 1fr 120px",
              gap: 32,
              alignItems: "center",
            }}
          >
            <SponsorLogo name={s.name} mark={s.mark} />
            <div>
              <div className="eyebrow eyebrow-accent">{s.kind}</div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: "var(--ink-2)",
                }}
              >
                {s.tagline}
              </div>
            </div>
            <div
              style={{
                textAlign: "right",
                fontFamily: "var(--font-geist-mono)",
                fontSize: 11,
                color: "var(--ink-3)",
              }}
            >
              {s.location}
            </div>
          </div>
        ))}

        <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end" }}>
          <a
            href="#"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: 11,
              color: "var(--ink-3)",
              textDecoration: "none",
              letterSpacing: "0.04em",
            }}
          >
            Sponsor an edition →
          </a>
        </div>
      </div>
    </div>
  </Section>
);

/* ========== VENUE ========== */
const Stat = ({ n, label }: { n: string; label: string }) => (
  <div>
    <div className="display chrome" style={{ fontSize: 48, lineHeight: 1 }}>
      {n}
    </div>
    <div className="eyebrow" style={{ marginTop: 8 }}>
      {label}
    </div>
  </div>
);

const ElastikaSketch = () => (
  <svg
    viewBox="0 0 400 500"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
  >
    <defs>
      <linearGradient id="el-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ff7eb6" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#b388ff" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#6dd5ff" stopOpacity="0.9" />
      </linearGradient>
    </defs>
    <rect
      x="40"
      y="40"
      width="320"
      height="420"
      stroke="rgba(180,210,255,0.15)"
      strokeWidth="1"
      fill="none"
    />
    {Array.from({ length: 8 }).map((_, i) => (
      <line
        key={i}
        x1={60 + i * 40}
        y1="440"
        x2={200}
        y2="320"
        stroke="rgba(180,210,255,0.08)"
        strokeWidth="0.5"
      />
    ))}
    <line x1="40" y1="440" x2="360" y2="440" stroke="rgba(180,210,255,0.2)" strokeWidth="1" />
    <path
      d="M 80 80 Q 200 180 320 100 Q 240 220 140 280 Q 80 200 200 320"
      stroke="url(#el-grad)"
      strokeWidth="1.6"
      fill="none"
    />
    <path
      d="M 100 110 Q 280 160 300 240 Q 180 290 220 380"
      stroke="#6dd5ff"
      strokeWidth="1.2"
      fill="none"
      opacity="0.6"
    />
    <path
      d="M 60 200 Q 200 140 340 220 Q 260 320 120 360"
      stroke="rgba(214,228,255,0.4)"
      strokeWidth="1"
      fill="none"
    />
    <circle cx="320" cy="90" r="14" fill="#ff7eb6" opacity="0.55" />
    <circle cx="320" cy="90" r="22" fill="#ff7eb6" opacity="0.18" />
  </svg>
);

export const Venue = () => (
  <Section
    id="venue"
    idx="06"
    eyebrow="The Venue"
    style={{ background: "linear-gradient(180deg, var(--bg) 0%, #0a1020 100%)" }}
  >
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
      <div>
        <div className="eyebrow eyebrow-accent">The Moore · Miami Design District</div>
        <h2
          className="display"
          style={{
            fontSize: 80,
            margin: "20px 0 28px",
            color: "var(--ink)",
            textWrap: "balance",
          }}
        >
          A room with the<br />
          <span className="chrome">ceilings</span> to match.
        </h2>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.55,
            color: "var(--ink-2)",
            maxWidth: 540,
          }}
        >
          The Moore is a 1920s former furniture showroom with Zaha Hadid's <em>Elastika</em>{" "}
          suspended through its atrium — restored as a hotel and members' space in 2024. A
          deliberate room: warm, quiet, with the acoustics that make a small breakfast feel like
          a private dinner.
        </p>

        <div
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 32,
          }}
        >
          <Stat n="4040" label="NE 2nd Ave" />
          <Stat n="1921" label="Year built" />
          <Stat n="42" label="Seats / breakfast" />
        </div>
      </div>

      <div
        className="glass"
        style={{
          aspectRatio: "4/5",
          position: "relative",
          overflow: "hidden",
          borderRadius: "var(--r-lg)",
        }}
      >
        <ElastikaSketch />
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 18,
            right: 18,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span className="eyebrow">Atrium · Plate 01</span>
          <span className="eyebrow">25.8138° N</span>
        </div>
      </div>
    </div>
  </Section>
);

/* ========== FOOTER ========== */
const FootCol = ({ title, links }: { title: string; links: string[] }) => (
  <div>
    <div className="eyebrow eyebrow-accent">{title}</div>
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        margin: "16px 0 0",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {links.map((l) => (
        <li key={l} style={{ fontSize: 13, color: "var(--ink-2)" }}>
          {l}
        </li>
      ))}
    </ul>
  </div>
);

export const Footer = () => (
  <footer
    style={{
      padding: "72px 64px 56px",
      borderTop: "1px solid var(--glass-bd)",
      background: "#020409",
    }}
  >
    <div
      className="footer-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
        gap: 48,
        marginBottom: 56,
      }}
    >
      <div>
        <Wordmark size={22} sub={false} />
        <p
          style={{
            marginTop: 18,
            fontSize: 13,
            lineHeight: 1.55,
            color: "var(--ink-3)",
            maxWidth: 320,
          }}
        >
          A standing breakfast for operators and capital working in AI — bi-weekly at The Moore
          in the Miami Design District.
        </p>
      </div>
      <FootCol title="Series" links={["Schedule", "Format", "Past editions", "Speakers"]} />
      <FootCol
        title="Get involved"
        links={["Apply", "Host a vertical", "Sponsor coffee", "Press"]}
      />
      <FootCol
        title="Contact"
        links={["hello@breakfast.ai", "@breakfastdotai", "+1 (305) ███-████"]}
      />
    </div>
    <div
      style={{
        paddingTop: 32,
        borderTop: "1px solid var(--glass-bd)",
        display: "flex",
        justifyContent: "space-between",
        fontFamily: "var(--font-geist-mono)",
        fontSize: 10,
        color: "var(--ink-4)",
      }}
    >
      <span>© 2026 Breakfast.ai</span>
      <span>The Moore · 4040 NE 2nd Ave · Miami</span>
      <span>25.8138° N · 80.1934° W</span>
    </div>
  </footer>
);
