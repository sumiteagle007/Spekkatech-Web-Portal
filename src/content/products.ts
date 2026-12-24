import type { OfferingStatus } from "./site";

export type ProductVideo = {
  src: string;
  poster: string;
  captions: string;
  title: string;
  description: string;
  caption: string;
  /** ISO-8601 duration for JSON-LD, e.g. PT64S */
  duration: string;
};

export type Product = {
  slug: string;
  name: string;
  badge: string;
  category: string;
  status: OfferingStatus;
  headline: string;
  positioning: string;
  description: string;
  highlights: { title: string; text: string }[];
  pillars: { title: string; text: string }[];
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
    badge: "HRMS · India payroll",
    category: "HR technology · India payroll",
    status: "available",
    headline: "KaryaHR",
    positioning: "Hiring-to-exit people operations, attendance, leave, and India payroll in one workspace.",
    description:
      "KaryaHR is a multi-tenant HRMS for growing companies. Organization structure, employee records, duty-window attendance, breaks, leave approvals, and India payroll stay in one workspace.",
    highlights: [
      {
        title: "Org chart",
        text: "Reporting lines are drawn from employee records, with search across name, code, designation, and department.",
      },
      {
        title: "Duty-window attendance",
        text: "Punches attach to a shift duty window, including night shifts that cross midnight, with GPS geofence and selfie capture.",
      },
      {
        title: "Breaks",
        text: "Employees start and end breaks during the duty window. Open breaks close when that window ends.",
      },
      {
        title: "Leave inbox",
        text: "Leave requests land in the task inbox, where approvers can review, approve, or reject them.",
      },
      {
        title: "India payroll",
        text: "Salary runs cover EPF, ESI, professional tax, LWF, and TDS, with payslips, EPF ECR, Form 24Q, and Form 16 exports.",
      },
      {
        title: "Employee records",
        text: "Branches, departments, designations, bulk Excel import, and effective-dated job history sit on the same organization.",
      },
      {
        title: "Hire to exit",
        text: "Onboarding, assets, expenses, resignation clearance, and full-and-final settlement follow the same approval path.",
      },
      {
        title: "Workspace security",
        text: "Each company is tenant-isolated. Privileged roles enroll TOTP MFA before sensitive payroll actions.",
      },
    ],
    pillars: [
      {
        title: "One organization record",
        text: "The org chart, employee profiles, and reporting managers stay aligned instead of living in separate sheets.",
      },
      {
        title: "Time that matches the shift",
        text: "Duty windows, punches, and breaks follow the assigned shift, including overnight duty.",
      },
      {
        title: "Approvals before payroll",
        text: "Leave decisions move through the inbox, then payroll can dry-run statutory deductions before a run is locked.",
      },
    ],
    capabilities: [],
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
        "A KaryaHR walkthrough using fictional Cedar and Pine Logistics records, covering the dashboard, directory, duty window, breaks, leave inbox, payroll lock, and workspace security.",
      caption: "KaryaHR overview with fictional Cedar & Pine Logistics records. No live employee data.",
      duration: "PT65S",
    },
  },
  {
    slug: "absquarehr",
    name: "ABsquareHR",
    badge: "ABsquare Solutions · HRMS",
    category: "HR technology · ABsquare Solutions",
    status: "available",
    headline: "ABsquareHR",
    positioning: "People operations for ABsquare Solutions, from hiring through India payroll and production.",
    description:
      "ABsquareHR is the HRMS for ABsquare Solutions Pvt Ltd. It keeps employee records, attendance, leave, statutory payroll, and recruitment in one tenant-isolated workspace. A Production module tracks PHI-free SOW quantities and earned hours.",
    highlights: [
      {
        title: "Organization and employees",
        text: "ABsquare organization structure, employee profiles, bulk Excel import, and effective-dated job history.",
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
        title: "SOW assignment",
        text: "Production work is booked against assigned statements of work, with hourly targets and units of measure.",
      },
      {
        title: "Earned hours",
        text: "Submitted SOW quantities convert to earned minutes from the hourly target, then roll into efficiency and utilization.",
      },
      {
        title: "PHI-free production sheets",
        text: "Daily production sheets record quantities, breaks, training, and downtime. Remarks that look like Social Security numbers are rejected.",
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
    pillars: [
      {
        title: "People operations for ABsquare",
        text: "Hiring, attendance, leave, and payroll stay on the ABsquare workspace rather than a generic HR shell.",
      },
      {
        title: "Payroll with a lock",
        text: "A dry-run shows statutory lines first. Approval and finalization keep a closed run from being edited.",
      },
      {
        title: "Production without patient identifiers",
        text: "SOW quantities and earned hours measure output. The production module is built to stay PHI-free.",
      },
    ],
    capabilities: [],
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
        "An ABsquareHR walkthrough using fictional demo records, covering overnight duty, the HRMS sweep, the source SOW catalog, earned hours, and PHI-free production governance.",
      caption: "ABsquareHR overview with fictional demo records. No live employee or patient data.",
      duration: "PT70S",
    },
  },
  {
    slug: "rcm-service-application",
    name: "RCM Service Application",
    badge: "Healthcare · RCM",
    category: "Healthcare · Revenue Cycle Management",
    status: "available",
    headline: "RCM Service Application",
    positioning: "Revenue cycle operations, brought into one clear, automated workspace.",
    description:
      "Our RCM service application supports healthcare revenue cycle teams with a structured, automation-first way to manage the work between a patient encounter and a resolved payment. The listing follows the stages of the revenue cycle and still needs confirmation against the current release.",
    highlights: [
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
    pillars: [
      {
        title: "One cycle view",
        text: "Patient access through payment stays visible as stages of the same revenue cycle.",
      },
      {
        title: "Work in a queue",
        text: "Claims, denials, and payments are meant to move as assigned work rather than scattered files.",
      },
    ],
    capabilities: [],
    capabilitiesConfirmed: false,
    relatedSolution: "healthcare-technology",
    reviewNote:
      "The product is listed under the name used by Spekka Technologies. Replace it if an official product name is confirmed.",
  },
];

export const comparisonCallout = {
  text: "Need a white-label or dedicated edition like ABsquareHR for your organization?",
  href: "/contact",
  cta: "Talk to Spekka",
};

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
