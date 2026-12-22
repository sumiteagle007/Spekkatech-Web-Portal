import type { OfferingStatus } from "./site";

export type IndustryArt =
  | "pulse"
  | "matrix"
  | "ledger"
  | "hex"
  | "shelves"
  | "rings"
  | "orbit"
  | "blocks";

export type Industry = {
  slug: string;
  name: string;
  art: IndustryArt;
  /** Two-stop gradient that gives each industry its own identity within the brand range. */
  tone: { from: string; to: string; accent: string };
  status: OfferingStatus;
  headline: string;
  text: string;
  focus: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    art: "pulse",
    tone: { from: "#0B3B4A", to: "#0E7490", accent: "#7FE0F0" },
    status: "available",
    headline: "Less administration. More care.",
    text: "Automation and revenue cycle technology that helps healthcare organizations reduce administrative load and keep information moving.",
    focus: ["Revenue cycle management", "Healthcare process automation", "Clinical and administrative data flows"],
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    art: "matrix",
    tone: { from: "#0C1B4D", to: "#1E5EFF", accent: "#9DB8FF" },
    status: "proposed",
    headline: "Engineering depth for technology-led businesses.",
    text: "Product engineering and platform expertise for companies whose product is the technology itself.",
    focus: ["Product engineering", "Platform modernization", "Delivery and reliability practices"],
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    art: "ledger",
    tone: { from: "#0B1220", to: "#1B3A8C", accent: "#8FB0FF" },
    status: "proposed",
    headline: "Systems built for scrutiny.",
    text: "Secure, auditable software and automation for institutions where accuracy and trust are the product.",
    focus: ["Process automation", "Data and reporting platforms", "Secure application engineering"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    art: "hex",
    tone: { from: "#172033", to: "#44566F", accent: "#B7C6DA" },
    status: "proposed",
    headline: "Connected operations, end to end.",
    text: "Digital workflows and data platforms that link planning, production and supply into one operational picture.",
    focus: ["Operational data platforms", "Workflow digitization", "System integration"],
  },
  {
    slug: "retail",
    name: "Retail",
    art: "shelves",
    tone: { from: "#073845", to: "#14A0BE", accent: "#A4ECF7" },
    status: "proposed",
    headline: "Commerce that feels effortless.",
    text: "Customer-facing applications and the operational data behind them, designed to work as one experience.",
    focus: ["Commerce applications", "Inventory and operations data", "Customer experience platforms"],
  },
  {
    slug: "education",
    name: "Education",
    art: "rings",
    tone: { from: "#141C52", to: "#3D6BFF", accent: "#B4C6FF" },
    status: "proposed",
    headline: "Platforms for learners and institutions.",
    text: "Digital platforms that support learners, educators and administrators with less friction.",
    focus: ["Learning and administration platforms", "Process automation", "Institutional analytics"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    art: "orbit",
    tone: { from: "#0F2A36", to: "#2C7F97", accent: "#9FDCEA" },
    status: "proposed",
    headline: "Technology that scales expertise.",
    text: "Tools that capture knowledge, streamline delivery and give clients a clearer view of the work.",
    focus: ["Workflow and knowledge systems", "Client-facing portals", "Automation of routine delivery"],
  },
  {
    slug: "enterprise",
    name: "Enterprise Organizations",
    art: "blocks",
    tone: { from: "#0B1220", to: "#24407A", accent: "#A9BEEC" },
    status: "proposed",
    headline: "Architecture for complex organizations.",
    text: "Platforms, integration and automation for organizations with many functions, systems and stakeholders.",
    focus: ["Enterprise platforms", "Integration and data strategy", "Intelligent automation at scale"],
  },
];
