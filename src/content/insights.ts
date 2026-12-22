export type InsightBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Insight = {
  slug: string;
  topic: string;
  title: string;
  summary: string;
  /** Visual motif used on cards and article headers. */
  motif: "flow" | "branch" | "layers" | "scale";
  body: InsightBlock[];
};

/**
 * Perspectives written for the launch of the site. They express engineering
 * viewpoints only: no client stories, statistics or dated claims.
 */
export const insights: Insight[] = [
  {
    slug: "automation-in-the-revenue-cycle",
    topic: "Healthcare",
    title: "Automation in the revenue cycle: where it actually helps",
    summary:
      "Revenue cycle work is full of steps that are repetitive, rule-based and time-sensitive. That makes it a natural fit for automation, provided the right steps are chosen.",
    motif: "flow",
    body: [
      {
        type: "p",
        text: "Revenue cycle management connects a patient encounter to a resolved payment. Between those two points sits a long chain of administrative work: verifying eligibility, capturing charges, preparing and submitting claims, following up, resolving denials and posting payments. Much of it is repetitive, rule-based and time-sensitive, which is exactly the profile of work that benefits from automation.",
      },
      { type: "h2", text: "Start with the hand-offs" },
      {
        type: "p",
        text: "The steps inside a single team are usually well understood. The delays tend to appear between teams, where information is re-keyed, a status is checked manually, or a task waits for someone to notice it. Mapping those hand-offs is the fastest way to find automation that matters.",
      },
      {
        type: "ul",
        items: [
          "Status checks that follow a fixed schedule and a fixed set of rules",
          "Data that is copied from one system into another without change",
          "Work queues that are sorted by hand each morning",
          "Exceptions that are only discovered at the end of the process",
        ],
      },
      { type: "h2", text: "Keep people where judgment is needed" },
      {
        type: "p",
        text: "Not every step should be automated. Resolving a complex denial or speaking with a patient about a balance calls for judgment and empathy. Good automation clears routine work out of the way so that experienced staff can spend their time on those cases, with the relevant context already assembled for them.",
      },
      { type: "h2", text: "Make the work visible" },
      {
        type: "p",
        text: "An automated step that cannot be observed is a risk. Each one should record what it did, flag what it could not do and make it easy for a person to step in. Visibility is also what allows a revenue cycle team to keep improving: when every stage of the cycle can be seen, the next bottleneck is easy to identify.",
      },
    ],
  },
  {
    slug: "start-with-the-decision",
    topic: "Artificial Intelligence",
    title: "Start with the decision, not the model",
    summary:
      "The most dependable AI projects begin by naming a decision that someone has to make, and only then ask what a model could contribute to it.",
    motif: "branch",
    body: [
      {
        type: "p",
        text: "It is tempting to begin an AI initiative with a technology: a new model, a new platform, a new capability. Projects that begin this way often produce impressive demonstrations and little change in how the organization operates. A more reliable starting point is a decision.",
      },
      { type: "h2", text: "Name the decision" },
      {
        type: "p",
        text: "Every organization makes recurring decisions: which request to handle first, whether a document is complete, what to order, who to contact. For each one it is possible to ask who makes it, how often, with what information, and what happens when it goes wrong. Those answers define what an AI capability would need to provide in order to be useful.",
      },
      { type: "h2", text: "Decide how you will know it works" },
      {
        type: "p",
        text: "Before any model is selected, agree how its contribution will be evaluated. That means a representative set of real examples, a definition of a good outcome and an understanding of which mistakes are tolerable and which are not. Evaluation designed at the start keeps a project honest when early results look promising.",
      },
      { type: "h2", text: "Design the hand-off to people" },
      {
        type: "p",
        text: "In most enterprise settings the right design keeps a person in the loop. The system narrows the options, shows the evidence behind its suggestion and makes it simple to accept, adjust or reject. Trust is built through that transparency, and the feedback it generates is what allows the system to improve.",
      },
      {
        type: "p",
        text: "Seen this way, the model is one component in a decision system. Choosing it is an engineering question that becomes much easier to answer once the decision itself is well understood.",
      },
    ],
  },
  {
    slug: "modernization-without-the-big-bang",
    topic: "Engineering",
    title: "Modernization without the big bang",
    summary:
      "Replacing a critical system in one step concentrates risk. Incremental modernization spreads it out and delivers value along the way.",
    motif: "layers",
    body: [
      {
        type: "p",
        text: "Long-lived systems accumulate value and complexity in equal measure. They encode years of business rules, and they are often difficult to change. The instinct to replace them entirely is understandable, but a single large cut-over concentrates risk into one moment and delays any benefit until the very end.",
      },
      { type: "h2", text: "Find the seams" },
      {
        type: "p",
        text: "Most systems have natural boundaries: a reporting module, a set of integrations, a self-contained workflow. These seams are where modernization can begin. A new component is introduced alongside the old one, traffic is moved gradually, and the legacy path is retired once the new one has proven itself.",
      },
      { type: "h2", text: "Put an interface in front" },
      {
        type: "p",
        text: "A stable interface in front of a legacy system allows everything behind it to change without disturbing the systems that depend on it. It also creates a place to observe how the system is really used, which is frequently different from how it was documented.",
      },
      { type: "h2", text: "Let each step stand on its own" },
      {
        type: "ul",
        items: [
          "Each increment should be releasable and useful by itself",
          "Each increment should be reversible if it does not behave as expected",
          "Each increment should leave the system easier to change than before",
        ],
      },
      {
        type: "p",
        text: "Incremental modernization asks for patience and discipline, and it rewards both. The organization keeps operating throughout, learns as it goes and arrives at a modern platform without ever having to stake everything on a single release.",
      },
    ],
  },
  {
    slug: "what-scalable-should-mean",
    topic: "Architecture",
    title: "What \u201cscalable\u201d should mean in an architecture review",
    summary:
      "Scalability is usually discussed in terms of traffic. For most enterprise systems, the harder questions are about change, teams and cost.",
    motif: "scale",
    body: [
      {
        type: "p",
        text: "Ask whether a system is scalable and the conversation usually turns to load: how many users, how many requests, how much data. Those are real concerns, and modern infrastructure has made them more tractable than they once were. In an architecture review, three other dimensions deserve equal attention.",
      },
      { type: "h2", text: "Scaling change" },
      {
        type: "p",
        text: "How easily can the system absorb a new requirement? Architectures that scale well with change have clear boundaries, few hidden dependencies and automated tests that make it safe to move quickly. A system that handles heavy load but takes months to modify has only solved part of the problem.",
      },
      { type: "h2", text: "Scaling teams" },
      {
        type: "p",
        text: "Software is shaped by the people who work on it. As more teams become involved, the architecture needs to let them work independently without stepping on each other. Well-defined interfaces and ownership matter as much as any technical pattern.",
      },
      { type: "h2", text: "Scaling cost" },
      {
        type: "p",
        text: "A system should become more economical per unit of work as it grows, not less. That requires knowing what drives cost, being able to see it and designing so that capacity follows demand.",
      },
      {
        type: "p",
        text: "A useful review keeps all four dimensions in view: load, change, teams and cost. The aim is not to optimize for every possible future but to make sure the architecture does not quietly rule out the ones that matter.",
      },
    ],
  },
];

export function getInsight(slug: string) {
  return insights.find((i) => i.slug === slug);
}

export function readingMinutes(insight: Insight) {
  const words = insight.body
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 220));
}
