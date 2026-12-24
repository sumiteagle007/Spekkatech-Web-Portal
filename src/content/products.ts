import type { OfferingStatus } from "./site";

export type ProductVideo = {
  src: string;
  poster: string;
  captions: string;
  title: string;
  description: string;
  /** ISO-8601 duration for JSON-LD, e.g. PT30S */
  duration: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  status: OfferingStatus;
  positioning: string;
  description: string;
  capabilities: { title: string; text: string }[];
  capabilitiesConfirmed: boolean;
  relatedSolution: string;
  demoHref?: string;
  demoLabel?: string;
  video?: ProductVideo;
  reviewNote?: string;
};

export const products: Product[] = [
  {
    slug: "karyahr",
    name: "KaryaHR",
    category: "HR technology · India payroll",
    status: "available",
    positioning: "Hiring-to-exit people operations, attendance, leave, and India payroll in one workspace.",
    description:
      "KaryaHR is a multi-tenant HRMS for growing companies. Employee records, attendance, leave, statutory payroll, recruitment, and exits stay on the same organization structure, with role-scoped access and MFA for privileged roles.",
    capabilities: [
      {
        title: "Organization and employee records",
        text: "Branches, departments, designations, and employee profiles, with bulk Excel import and effective-dated job history.",
      },
      {
        title: "Attendance, shifts, and leave",
        text: "GPS geofenced punches with selfie capture, shift rosters, biometric push ingestion, and an append-only leave ledger.",
      },
      {
        title: "India payroll",
        text: "Configurable salary runs with EPF, ESI, professional tax, LWF, and TDS, plus payslips, EPF ECR, Form 24Q, and Form 16 exports.",
      },
      {
        title: "Workflows from hire to exit",
        text: "Approvals, pre-joiner onboarding, asset tracking, expense claims, resignation clearance, and full-and-final settlement.",
      },
      {
        title: "Recruitment and performance",
        text: "Requisitions, candidate pipelines, interview scorecards, offer letters, review cycles, and OKR tracking.",
      },
      {
        title: "Workspace security",
        text: "Tenant isolation, TOTP MFA for privileged roles, and consent-based read-only support access.",
      },
    ],
    capabilitiesConfirmed: true,
    relatedSolution: "hr-technology",
    demoHref: "/contact?product=karyahr",
    demoLabel: "Request Demo",
    video: {
      src: "/products/karyahr.mp4",
      poster: "/products/karyahr-poster.jpg",
      captions: "/products/karyahr.vtt",
      title: "KaryaHR product overview",
      description:
        "A short KaryaHR walkthrough using fictional demo records for Cedar and Pine Logistics, covering employee records, attendance, leave, and India payroll.",
      duration: "PT30S",
    },
  },
  {
    slug: "absquarehr",
    name: "ABsquareHR",
    category: "HR technology · ABsquare Solutions",
    status: "available",
    positioning: "People operations for ABsquare Solutions, from hiring through India payroll.",
    description:
      "ABsquareHR is the HRMS for ABsquare Solutions Pvt Ltd. It keeps employee records, attendance, leave, statutory payroll, recruitment, and exits in one tenant-isolated workspace, with MFA for privileged roles.",
    capabilities: [
      {
        title: "Organization and employee records",
        text: "ABsquare organization structure and employee profiles, including bulk Excel import and effective-dated job history.",
      },
      {
        title: "Attendance, shifts, and leave",
        text: "GPS geofenced punches with selfie capture, fixed, night, and rotational rosters, and an append-only leave ledger.",
      },
      {
        title: "India payroll",
        text: "Dry-run payroll, a two-stage lock, EPF, ESI, professional tax, LWF, and TDS, plus payslips and Form 16 and Form 24Q exports.",
      },
      {
        title: "Workflows from hire to exit",
        text: "Approvals, pre-joiner onboarding, assets, expenses, resignation clearance, and full-and-final settlement.",
      },
      {
        title: "Recruitment and performance",
        text: "Requisitions, candidate pipelines, interview scorecards, offer letters, review cycles, and OKR tracking.",
      },
      {
        title: "Workspace security",
        text: "Tenant isolation, TOTP MFA for privileged roles, and consent-based read-only support access.",
      },
    ],
    capabilitiesConfirmed: true,
    relatedSolution: "hr-technology",
    demoHref: "/contact?product=absquarehr",
    demoLabel: "Request Demo",
    video: {
      src: "/products/absquarehr.mp4",
      poster: "/products/absquarehr-poster.jpg",
      captions: "/products/absquarehr.vtt",
      title: "ABsquareHR product overview",
      description:
        "A short ABsquareHR walkthrough using fictional demo records, covering the ABsquare workspace, shifts, payroll lock, and recruitment.",
      duration: "PT30S",
    },
  },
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
    reviewNote:
      "The product is listed under the name used by Spekka Technologies. Replace it if an official product name is confirmed.",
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

export function productDemoPrefill(product: string | null | undefined) {
  if (product === "karyahr") {
    return {
      interest: "HR technology",
      message: "I would like a demo of KaryaHR.",
    };
  }
  if (product === "absquarehr") {
    return {
      interest: "HR technology",
      message: "I would like a demo of ABsquareHR.",
    };
  }
  return null;
}
