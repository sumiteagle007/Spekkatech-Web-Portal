export type ThemeViz = "workflow" | "decision" | "forecast" | "automation" | "data" | "ecosystem";

export type InnovationTheme = {
  key: ThemeViz;
  title: string;
  text: string;
  detail: string;
};

export const innovation = {
  eyebrow: "Innovation & AI",
  headline: "Beyond Technology. Into Intelligence.",
  lede: "Modern enterprises run on signals: documents, transactions, events and conversations. Intelligence is what turns those signals into better decisions and work that completes itself.",
  /**
   * Shown alongside the themes so visitors can tell current offerings apart
   * from the way we think about applied AI.
   */
  distinction: {
    available: {
      label: "Available today",
      text: "Healthcare automation and our RCM service application.",
    },
    concept: {
      label: "Capability themes",
      text: "The six themes below describe how we approach applied AI and automation. They are areas of engineering focus, not product announcements.",
    },
  },
};

export const themes: InnovationTheme[] = [
  {
    key: "workflow",
    title: "Intelligent workflows",
    text: "Work that routes itself to the right person or system, with context attached.",
    detail:
      "Workflows that understand what they are carrying can prioritize, route and escalate without waiting for someone to triage a queue.",
  },
  {
    key: "decision",
    title: "AI-powered decision-making",
    text: "Recommendations at the moment of decision, with the reasoning visible.",
    detail:
      "The most useful AI sits inside an existing decision. It narrows the options, shows its evidence and leaves the final call with a person.",
  },
  {
    key: "forecast",
    title: "Predictive intelligence",
    text: "Patterns in historical data used to anticipate what is likely to happen next.",
    detail:
      "Forecasts are most valuable when they arrive early enough to act on and come with an honest statement of uncertainty.",
  },
  {
    key: "automation",
    title: "Process automation",
    text: "Repetitive, rule-based steps executed consistently, around the clock.",
    detail:
      "Automation is a reliability discipline as much as an efficiency one. Every automated step should be observable and reversible.",
  },
  {
    key: "data",
    title: "Enterprise data intelligence",
    text: "Scattered operational data shaped into a trusted, queryable foundation.",
    detail:
      "Intelligence is limited by the data beneath it. Clean models, clear ownership and quality checks come before any algorithm.",
  },
  {
    key: "ecosystem",
    title: "Connected digital ecosystems",
    text: "Systems, partners and devices exchanging information without manual bridges.",
    detail:
      "Value compounds when systems share context. Well-designed interfaces let each new connection make the whole more capable.",
  },
];

/** Labels used by the animated signal-to-action diagram. */
export const signalDiagram = {
  inputs: ["Documents", "Transactions", "Events", "Conversations"],
  core: "Intelligence layer",
  outputs: ["Decisions", "Predictions", "Automation", "Insight"],
};
