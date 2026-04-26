"use client";

import { useState, type CSSProperties } from "react";
import { Button, Section } from "./atoms";
import { VERTICALS } from "./content";

const inputStyle: CSSProperties = {
  background: "transparent",
  border: "none",
  borderBottom: "1px solid var(--glass-bd)",
  padding: "8px 0",
  fontFamily: "var(--font-geist-sans)",
  fontSize: 18,
  color: "var(--ink)",
  outline: "none",
  resize: "vertical",
};

type FormRowProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  textarea?: boolean;
};

const FormRow = ({ label, name, type = "text", placeholder, textarea }: FormRowProps) => (
  <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <span className="eyebrow">{label}</span>
    {textarea ? (
      <textarea name={name} placeholder={placeholder} rows={3} style={inputStyle} />
    ) : (
      <input type={type} name={name} placeholder={placeholder} style={inputStyle} />
    )}
  </label>
);

export const Apply = () => {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Section id="apply" idx="07" eyebrow="Request an invite">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 96 }}>
        <div>
          <h2 className="display" style={{ fontSize: 72, margin: 0, textWrap: "balance" }}>
            Tell us<br />
            what you're<br />
            <span className="chrome">shipping.</span>
          </h2>
          <p
            style={{
              marginTop: 28,
              fontSize: 15,
              lineHeight: 1.55,
              color: "var(--ink-2)",
              maxWidth: 480,
            }}
          >
            We read every application. The bar is straightforward: are you operating, deploying,
            or funding AI in one of the rotating verticals? If so, you're probably in.
          </p>
          <div
            style={{
              marginTop: 40,
              fontFamily: "var(--font-geist-mono)",
              fontSize: 11,
              color: "var(--ink-3)",
              lineHeight: 2,
            }}
          >
            <div>RESPONSE_WITHIN_48_HOURS</div>
            <div>NO_STANDING_WAITLIST_FEES</div>
            <div>BRING_ONE_PLUS_ONE_IF_APPROVED</div>
          </div>
        </div>

        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="glass"
            style={{ padding: 36, display: "flex", flexDirection: "column", gap: 22 }}
          >
            <FormRow label="Name" name="name" placeholder="Full name" />
            <FormRow label="Company" name="co" placeholder="Where you operate or invest" />
            <FormRow label="Role" name="role" placeholder="Founder · Partner · Operator" />
            <FormRow label="Email" name="email" type="email" placeholder="you@company.com" />
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>
                Vertical of interest
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {VERTICALS.map((v) => (
                  <label
                    key={v.id}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 14px",
                      border: "1px solid var(--glass-bd)",
                      borderRadius: 999,
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: 11,
                      cursor: "pointer",
                      color: "var(--ink-2)",
                    }}
                  >
                    <input type="checkbox" style={{ accentColor: v.color }} /> {v.name}
                  </label>
                ))}
              </div>
            </div>
            <FormRow
              label="What are you shipping?"
              name="ship"
              textarea
              placeholder="One or two sentences. Be specific."
            />
            <div style={{ marginTop: 8 }}>
              <Button kind="accent" type="submit">
                Submit application →
              </Button>
            </div>
          </form>
        ) : (
          <div className="glass" style={{ padding: 40 }}>
            <div className="eyebrow eyebrow-accent">Received</div>
            <h3
              className="display"
              style={{ fontSize: 40, margin: "16px 0 14px", color: "var(--ink)" }}
            >
              We'll be in touch within 48 hours.
            </h3>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.55,
                color: "var(--ink-2)",
                margin: 0,
              }}
            >
              Check your inbox for a calendar hold for the next breakfast in your vertical. If
              you don't see it by Monday, search "Breakfast.ai".
            </p>
          </div>
        )}
      </div>
    </Section>
  );
};
