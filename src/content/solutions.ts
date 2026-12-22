import type { OfferingStatus } from "./site";

export type SolutionIcon =
  | "ai"
  | "software"
  | "automation"
  | "transform"
  | "cloud"
  | "data"
  | "people"
  | "health"
  | "apps"
  | "compass";

export type Solution = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: SolutionIcon;
  /**
   * "available" – confirmed by Spekka Technologies as a current offering.
   * "proposed"  – a suggested service category awaiting confirmation.
   */
  status: OfferingStatus;
  summary: string;
  description: string;
  focus: string[];
  /** Plain-language outcomes, deliberately free of numerical claims. */
  outcomes: string[];
};

export const solutions: Solution[] = [
  {
    slug: "healthcare-technology",
    title: "Healthcare Technology & Automation",
    shortTitle: "Healthcare Technology",
    icon: "health",
    status: "available",
    summary:
      "Healthcare automation and revenue cycle management technology that reduces administrative burden.",
    description:
      "Healthcare is where Spekka's work is most concrete today. We build automation for healthcare operations and provide an RCM service application for revenue cycle teams, so that more time goes to care and less to paperwork.",
    focus: [
      "Healthcare process automation",
      "Revenue cycle management (RCM)",
      "RCM service application",
      "Healthcare data and integration",
    ],
    outcomes: [
      "Less manual effort across administrative workflows",
      "Clearer visibility into the revenue cycle",
      "Systems that exchange information reliably",
    ],
  },
  {
    slug: "ai-machine-learning",
    title: "Artificial Intelligence & Machine Learning",
    shortTitle: "AI & Machine Learning",
    icon: "ai",
    status: "proposed",
    summary:
      "Applied AI that turns operational data into decisions, predictions and assistance people can trust.",
    description:
      "We design and engineer machine learning and generative AI capabilities around specific business decisions, from document understanding and forecasting to assistants embedded in everyday tools. Every model is built to be measured, governed and improved.",
    focus: [
      "Machine learning models and evaluation",
      "Generative AI and language applications",
      "Document and data understanding",
      "Responsible AI and model governance",
    ],
    outcomes: [
      "Decisions supported by evidence rather than intuition alone",
      "AI that fits into existing tools and workflows",
      "Models that can be explained, monitored and improved",
    ],
  },
  {
    slug: "enterprise-software",
    title: "Enterprise Software Development",
    shortTitle: "Enterprise Software",
    icon: "software",
    status: "proposed",
    summary: "Robust, maintainable software built for the scale and scrutiny of enterprise operations.",
    description:
      "From core platforms to the integrations that hold them together, we engineer software that is dependable on day one and still easy to change years later. Clear architecture, automated quality checks and thorough documentation are part of the build, not an afterthought.",
    focus: [
      "Platform and product engineering",
      "API and integration architecture",
      "Legacy modernization",
      "Quality engineering and release automation",
    ],
    outcomes: [
      "Systems that stay maintainable as they grow",
      "Integrations that behave predictably",
      "Releases that are routine rather than risky",
    ],
  },
  {
    slug: "intelligent-automation",
    title: "Intelligent Business Automation",
    shortTitle: "Intelligent Automation",
    icon: "automation",
    status: "proposed",
    summary: "Automation that removes repetitive work and leaves people free to apply judgment.",
    description:
      "We map how work really moves through an organization, then automate the steps that are repetitive, rule-based or document-heavy. People stay in the loop where judgment matters, and every automated step is observable.",
    focus: [
      "Workflow and process automation",
      "Document-driven automation",
      "Human-in-the-loop design",
      "Monitoring and exception handling",
    ],
    outcomes: [
      "Fewer hand-offs and less re-keying",
      "Consistent execution of routine processes",
      "Exceptions surfaced early, with context",
    ],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    shortTitle: "Digital Transformation",
    icon: "transform",
    status: "proposed",
    summary: "A practical path from current-state complexity to connected, digital-first operations.",
    description:
      "Transformation succeeds when it is sequenced around business priorities. We assess where technology is holding the organization back, define a realistic roadmap and deliver it in stages that each create value on their own.",
    focus: [
      "Capability and process assessment",
      "Transformation roadmaps",
      "Platform consolidation",
      "Change enablement",
    ],
    outcomes: [
      "A shared, prioritized view of what to change",
      "Progress delivered in usable increments",
      "Teams prepared to adopt new ways of working",
    ],
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure Solutions",
    shortTitle: "Cloud & Infrastructure",
    icon: "cloud",
    status: "proposed",
    summary: "Cloud foundations designed for resilience, security and cost clarity.",
    description:
      "We design, migrate and operate cloud environments that are reproducible and observable. Infrastructure is defined as code, environments are consistent, and teams can see what is running and what it costs.",
    focus: [
      "Cloud architecture and migration",
      "Infrastructure as code",
      "Observability and reliability",
      "Cost and performance optimization",
    ],
    outcomes: [
      "Environments that can be rebuilt and audited",
      "Operational issues detected before users notice",
      "Spending that maps to real usage",
    ],
  },
  {
    slug: "data-engineering-analytics",
    title: "Data Engineering & Analytics",
    shortTitle: "Data & Analytics",
    icon: "data",
    status: "proposed",
    summary: "Trusted data pipelines and analytics that make information usable across the enterprise.",
    description:
      "Good decisions depend on data people trust. We build the pipelines, models and quality controls that turn scattered operational data into a dependable foundation for reporting, analytics and AI.",
    focus: [
      "Data pipelines and platforms",
      "Data modeling and quality",
      "Dashboards and self-service analytics",
      "Analytics-ready architecture",
    ],
    outcomes: [
      "One consistent version of key business data",
      "Reporting that teams can serve themselves",
      "A foundation ready for advanced analytics",
    ],
  },
  {
    slug: "hr-technology",
    title: "HR Technology & Enterprise Platforms",
    shortTitle: "HR Technology",
    icon: "people",
    status: "proposed",
    summary:
      "Platforms that simplify how organizations manage people, processes and internal services.",
    description:
      "Internal platforms shape the everyday experience of work. We build and integrate HR and enterprise systems that make routine tasks simple for employees and give administrators accurate, connected information.",
    focus: [
      "Workforce and HR platforms",
      "Employee self-service experiences",
      "Enterprise system integration",
      "Workflow and approvals",
    ],
    outcomes: [
      "Routine requests handled without friction",
      "People data that stays consistent across systems",
      "Administrative teams freed from manual coordination",
    ],
  },
  {
    slug: "custom-application-development",
    title: "Custom Application Development",
    shortTitle: "Custom Applications",
    icon: "apps",
    status: "proposed",
    summary: "Purpose-built web and mobile applications shaped around the way your teams work.",
    description:
      "When off-the-shelf software forces a compromise, a purpose-built application can become an advantage. We take ideas from concept to production with careful experience design and a backend built to last.",
    focus: [
      "Web and mobile applications",
      "Experience design and prototyping",
      "Secure, scalable backends",
      "Ongoing enhancement and support",
    ],
    outcomes: [
      "Software that matches the process, not the other way round",
      "Interfaces people understand without training",
      "A codebase ready for the next set of requirements",
    ],
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    shortTitle: "Technology Consulting",
    icon: "compass",
    status: "proposed",
    summary: "Clear, senior technical guidance for the decisions that shape the years ahead.",
    description:
      "Some technology decisions are expensive to reverse. We provide independent, engineering-grounded advice on architecture, platform choices and delivery practices, and we are comfortable being accountable for building what we recommend.",
    focus: [
      "Architecture reviews",
      "Technology strategy and roadmaps",
      "Build-versus-buy evaluation",
      "Engineering practice uplift",
    ],
    outcomes: [
      "Decisions made with the trade-offs in plain view",
      "A roadmap engineering and leadership both believe in",
      "Practices that raise delivery quality",
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
