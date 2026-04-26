export type VerticalId = "realestate" | "finance" | "legal" | "ops" | "healthcare";

export type Speaker = {
  name: string;
  role: string;
  initials: string;
  role_kind: "ceo" | "host";
};

export type Vertical = {
  id: VerticalId;
  name: string;
  color: string;
  date: string;
  month: string;
  headline: string;
  dek: string;
  speakers: Speaker[];
  ceo_firm: string;
};

export type ScheduleStatus = "open" | "closed" | "waitlist";

export type ScheduleRow = {
  date: string;
  month: string;
  vertical: VerticalId;
  title: string;
  host: string;
  status: ScheduleStatus;
};

export type FormatBlock = {
  time: string;
  title: string;
  desc: string;
  anchor?: "ceo" | "expert" | "demo";
};

export type WhoRow = { title: string; desc: string; share: string };

export type Sponsor = {
  name: string;
  mark: string;
  kind: string;
  tagline: string;
  location: string;
};

export const VERTICALS: Vertical[] = [
  {
    id: "realestate",
    name: "Real Estate",
    color: "var(--c-realestate)",
    date: "14",
    month: "May",
    headline: "What 18 months of generative AI actually changed in Miami real estate.",
    dek: "An operator-only conversation on AI in acquisitions, leasing, and asset management — what's quietly working at scale, what's quietly failing, and what the next 18 months look like for Miami's most exposed asset class.",
    speakers: [
      { name: "CEO · TBA", role: "CEO · Top-3 Miami brokerage", initials: "—", role_kind: "ceo" },
      { name: "Interviewer · TBA", role: "Founding partner · Breakfast.ai", initials: "BC", role_kind: "host" },
    ],
    ceo_firm: "Top-3 Miami brokerage",
  },
  {
    id: "finance",
    name: "Finance",
    color: "var(--c-finance)",
    date: "30",
    month: "Apr",
    headline: "Underwriting with LLMs — what private credit actually trusts.",
    dek: "A working session on AI in private credit, treasury, and underwriting workflows. Where models are accelerating diligence, where they're being kept on a short leash, and what's coming next from Miami's growing concentration of allocators.",
    speakers: [
      { name: "CEO · TBA", role: "CEO · Major Miami private credit firm", initials: "—", role_kind: "ceo" },
      { name: "Interviewer · TBA", role: "Founding partner · Breakfast.ai", initials: "BC", role_kind: "host" },
    ],
    ceo_firm: "Major Miami private credit firm",
  },
  {
    id: "legal",
    name: "Legal",
    color: "var(--c-legal)",
    date: "28",
    month: "May",
    headline: "Beyond review: AI as opposing counsel in M&A.",
    dek: "What happens when both sides of the table are running models on the same data room. A frank look at where AI is reshaping deal mechanics, billable structures, and the relationship between partner judgment and machine output.",
    speakers: [
      { name: "Managing Partner · TBA", role: "Managing Partner · Top-5 Miami law firm", initials: "—", role_kind: "ceo" },
      { name: "Interviewer · TBA", role: "Founding partner · Breakfast.ai", initials: "BC", role_kind: "host" },
    ],
    ceo_firm: "Top-5 Miami law firm",
  },
  {
    id: "ops",
    name: "Ops",
    color: "var(--c-ops)",
    date: "11",
    month: "Jun",
    headline: "From copilot to autopilot: when do you actually pull the human?",
    dek: "Operators running AI through dispatch, supply, and back-office workflows on what's been delegated, what's been clawed back, and the failure modes nobody puts in the case study.",
    speakers: [
      { name: "CEO · TBA", role: "CEO · Major South Florida logistics co.", initials: "—", role_kind: "ceo" },
      { name: "Interviewer · TBA", role: "Founding partner · Breakfast.ai", initials: "BC", role_kind: "host" },
    ],
    ceo_firm: "Major South Florida logistics co.",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    color: "var(--c-healthcare)",
    date: "25",
    month: "Jun",
    headline: "Clinical decision support that survives a malpractice deposition.",
    dek: "A candid conversation on deploying AI in clinical and revenue-cycle settings — what passes legal, what passes the bedside test, and how Miami's hospital systems are quietly rewriting their playbooks.",
    speakers: [
      { name: "CEO · TBA", role: "CEO · Major South Florida health system", initials: "—", role_kind: "ceo" },
      { name: "Interviewer · TBA", role: "Founding partner · Breakfast.ai", initials: "BC", role_kind: "host" },
    ],
    ceo_firm: "Major South Florida health system",
  },
];

export const SCHEDULE_ROWS: ScheduleRow[] = [
  { date: "30", month: "Apr", vertical: "finance", title: "Underwriting with LLMs — what private credit actually trusts.", host: "Hosted with Brickell Capital", status: "closed" },
  { date: "14", month: "May", vertical: "realestate", title: "What 18 months of GenAI changed in Miami real estate.", host: "Hosted with The Moore", status: "open" },
  { date: "28", month: "May", vertical: "legal", title: "Beyond review: AI as opposing counsel in M&A.", host: "Hosted with Stearns Weaver", status: "open" },
  { date: "11", month: "Jun", vertical: "ops", title: "From copilot to autopilot: when do you actually pull the human?", host: "Hosted with Ryder", status: "waitlist" },
  { date: "25", month: "Jun", vertical: "healthcare", title: "Clinical decision support that survives a malpractice deposition.", host: "Hosted with Baptist Health", status: "open" },
];

export const FORMAT_BLOCKS: FormatBlock[] = [
  { time: "8:00 — 8:25", title: "Coffee + 60-second rounds", desc: "Cuban coffee, name tags by company. Every attendee gets 60 seconds: name, firm, one sentence on what they're shipping. The room knows itself before we start." },
  { time: "8:25 — 9:00", title: "CEO Fireside Chat", desc: "The first anchor: a sitting CEO of a top Miami firm in the vertical, interviewed live on what they're deploying — and the most expensive thing they got wrong. On the record. ~35 minutes.", anchor: "ceo" },
  { time: "9:00 — 9:15", title: "Off-record Q&A", desc: "Chatham House. The CEO stays at the front; recorders go down. The real conversation — the one that doesn't happen on stage." },
  { time: "9:15 — 9:30", title: "AI Expert Brief", desc: "The second anchor: a working AI practitioner — researcher, founder, or applied-AI lead — frames what's actually deployable in this vertical right now. What's mature, what's overhyped, and where the next 12 months go.", anchor: "expert" },
  { time: "9:30 — 9:45", title: "Deploy of the Day", desc: "The third anchor: one operator. One system in production. Quantified ROI required (cost saved, hours reclaimed, revenue lifted) and one failure mode disclosed. No metric, no mic.", anchor: "demo" },
  { time: "9:45 — 9:55", title: "Legal Heads-Up", desc: "A partner from a top Miami law firm surfaces one real legal hurdle that companies in this vertical are actually hitting when they deploy AI — privacy, liability, IP, regulatory. Ten minutes, plain English, no disclaimers." },
  { time: "9:55 — 10:00", title: "Friction + Stack handout", desc: "Closing handout: anonymized friction notes from the room, plus a one-pager on the featured CEO's stack — models, vendors, infra, headcount. Tangible benchmark for your own deploy. Circulated to attendees only." },
];

export const WHO_ROWS: WhoRow[] = [
  { title: "Operators shipping AI in production", desc: "Founders, heads of AI, and engineering leaders with at least one model or agent in front of paying users.", share: "≈ 55%" },
  { title: "Capital with conviction in the vertical", desc: "VC, growth, PE, and family offices with active checks in the rotating industry. No tourists.", share: "≈ 30%" },
  { title: "Industry incumbents leaning forward", desc: "Senior operators at the largest Miami-based players in the vertical — buyers, partners, talent.", share: "≈ 15%" },
];

export const SPONSORS: Sponsor[] = [
  { name: "Caldera Law", mark: "C", kind: "Founding partner", tagline: "Boutique tech & venture firm advising Miami's most active AI operators.", location: "Brickell" },
  { name: "GSS Analytix", mark: "G", kind: "Founding partner", tagline: "Applied analytics shop building production AI systems for finance and real estate.", location: "Coral Gables" },
  { name: "Carnegie Mellon AI Lab", mark: "CM", kind: "Founding partner", tagline: "CMU's applied AI lab, providing research access and visiting fellows for each edition.", location: "Pittsburgh · Miami" },
];
