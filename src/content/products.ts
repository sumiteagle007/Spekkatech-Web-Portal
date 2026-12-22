import type { OfferingStatus } from "./site";

export type Product = {
  slug: string;
  /**
   * Working name. Spekka Technologies described this product as its
   * "RCM Service application"; replace with the official product name if one exists.
   */
  name: string;
  category: string;
  status: OfferingStatus;
  positioning: string;
  description: string;
  /**
   * Capability areas. These describe the revenue cycle stages the application
   * addresses and must be confirmed against the current release before launch.
   */
  capabilities: { title: string; text: string }[];
  capabilitiesConfirmed: boolean;
  relatedSolution: string;
};

export const products: Product[] = [
  {
    slug: "rcm-service-application",
    name: "RCM Service Application",
    category: "Healthcare · Revenue Cycle Management",
    status: "available",
    positioning: "Revenue cycle operations, brought into one clear, automated workspace.",
    description:
      "Our RCM service application supports healthcare revenue cycle teams with a structured, automation-first way to manage the work between a patient encounter and a resolved payment.",
    capabilities: [
      {
        title: "Patient access",
        text: "Registration and eligibility information captured cleanly at the start of the cycle.",
      },
      {
        title: "Coding and charge capture",
        text: "Structured hand-off from clinical documentation to billable charges.",
      },
      {
        title: "Claims management",
        text: "Claim preparation, submission and status tracking in a single queue.",
      },
      {
        title: "Denial management",
        text: "Denied claims routed to the right person with the context needed to resolve them.",
      },
      {
        title: "Payments and reconciliation",
        text: "Remittances posted and reconciled against expected reimbursement.",
      },
      {
        title: "Operational visibility",
        text: "A shared view of work in progress across the revenue cycle.",
      },
    ],
    capabilitiesConfirmed: false,
    relatedSolution: "healthcare-technology",
  },
];

/** Secondary entries on the Products page that are services rather than named products. */
export const platformAreas = [
  {
    title: "Healthcare automation",
    text: "Automation engineered around healthcare administrative and operational workflows.",
    href: "/solutions/healthcare-technology",
    cta: "View solution",
  },
  {
    title: "Your platform, engineered",
    text: "Have a proprietary platform or internal application in mind? We design and build enterprise products to specification.",
    href: "/contact",
    cta: "Discuss a platform",
  },
];
