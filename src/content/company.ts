export type Pillar = {
  key: "innovation" | "engineering" | "transformation";
  title: string;
  text: string;
};

export const intro = {
  eyebrow: "Company",
  headline: "Building the Technology Behind Tomorrow.",
  statement:
    "Spekka Technologies is an innovation-driven technology company. We engineer intelligent, scalable solutions that are shaped around how a business actually works, and where it wants to go next.",
  body: "We believe technology earns its place when it makes an organization simpler to run, faster to adapt and better at serving the people who depend on it. That belief guides what we build and how we build it.",
};

export const pillars: Pillar[] = [
  {
    key: "innovation",
    title: "Innovation",
    text: "We explore emerging technology with a practical eye, adopting what creates real advantage and leaving the noise behind.",
  },
  {
    key: "engineering",
    title: "Engineering Excellence",
    text: "Clear architecture, disciplined delivery and attention to detail. Quality is designed in from the first commit.",
  },
  {
    key: "transformation",
    title: "Business Transformation",
    text: "Technology is the means. The goal is an organization that operates with more clarity, speed and confidence.",
  },
];

export type Reason = {
  key:
    | "engineering"
    | "business"
    | "scalable"
    | "practices"
    | "automation"
    | "security"
    | "partnership";
  title: string;
  text: string;
};

export const reasons: Reason[] = [
  {
    key: "engineering",
    title: "Engineering-led approach",
    text: "Engineers are involved from the first conversation. Decisions about scope, architecture and delivery are made by the people responsible for building them.",
  },
  {
    key: "scalable",
    title: "Scalable architecture",
    text: "Systems are designed in layers that can grow, be replaced and be extended without starting again.",
  },
  {
    key: "business",
    title: "Business-focused technology",
    text: "Every technical choice is traced back to an outcome the business cares about.",
  },
  {
    key: "practices",
    title: "Modern development practices",
    text: "Version-controlled infrastructure, automated testing and continuous delivery as standard.",
  },
  {
    key: "automation",
    title: "Intelligent automation",
    text: "We look for the repetitive work inside every process and design it out.",
  },
  {
    key: "security",
    title: "Security-conscious engineering",
    text: "Security and privacy are considered at design time, reviewed during the build and verified before release.",
  },
  {
    key: "partnership",
    title: "Long-term technology partnerships",
    text: "We stay involved after launch. The most valuable work often happens once real users and real data arrive.",
  },
];

export type Stage = {
  number: string;
  title: string;
  text: string;
  activities: string[];
};

export const approach: Stage[] = [
  {
    number: "01",
    title: "Discover",
    text: "We start with the business, not the backlog: goals, constraints, users and the systems already in place.",
    activities: ["Stakeholder conversations", "Process and system review", "Problem framing"],
  },
  {
    number: "02",
    title: "Strategize",
    text: "We define the architecture, priorities and roadmap that connect the ambition to a plan that can be delivered.",
    activities: ["Solution architecture", "Prioritized roadmap", "Delivery plan"],
  },
  {
    number: "03",
    title: "Engineer",
    text: "We build iteratively with modern practices, continuous quality checks and progress you can see.",
    activities: ["Iterative delivery", "Automated testing", "Regular demonstrations"],
  },
  {
    number: "04",
    title: "Transform",
    text: "We launch, integrate and enable teams so that the new technology becomes the new way of working.",
    activities: ["Rollout and integration", "Team enablement", "Operational handover"],
  },
  {
    number: "05",
    title: "Evolve",
    text: "We measure, learn and keep improving as the business and the technology move forward.",
    activities: ["Monitoring and feedback", "Continuous improvement", "Next-phase planning"],
  },
];

export const capabilityStrip = [
  "Artificial Intelligence",
  "Enterprise Software",
  "Intelligent Automation",
  "Digital Transformation",
  "Cloud & Infrastructure",
  "Data Engineering",
  "Healthcare Technology",
  "Revenue Cycle Management",
  "Custom Applications",
  "Technology Consulting",
];
