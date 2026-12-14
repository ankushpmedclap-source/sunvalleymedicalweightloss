import { qualificationCta } from "@/config/cta";

/**
 * Provisional rates from the project brief.
 * Fill a pending plan's monthlyPrice and set approvalStatus to "provisional"
 * or "approved" to publish that medication's cards. Leave totalPlanCost null
 * until billing is confirmed. A monthly rate is not a billing schedule.
 */

export type PlanId = "kickstart" | "momentum" | "transform";

export type MedicationId = "semaglutide" | "tirzepatide";

export type PricingApprovalStatus = "approved" | "provisional" | "pending";

export type BillingFrequency = "unconfirmed" | "monthly" | "per-plan";

export type BenefitIcon =
  | "laptop"
  | "stethoscope"
  | "package"
  | "calendar"
  | "sliders"
  | "shield";

export type PricingPlan = {
  id: PlanId;
  name: string;
  durationLabel: string;
  durationMonths: 1 | 3 | 6;
  monthlyPrice: number | null;
  totalPlanCost: number | null;
  billingFrequency: BillingFrequency;
  approvalStatus: PricingApprovalStatus;
  includedServices: readonly string[];
  additionalFees: readonly string[] | null;
  cta: {
    label: string;
    href: string | null;
  };
};

export type MedicationPricing = {
  id: MedicationId;
  name: string;
  plans: readonly PricingPlan[];
  startingMonthlyPrice: number | null;
  startingPriceStatus: PricingApprovalStatus;
  pendingDetail: string;
};

export type PricingBenefit = {
  id: string;
  label: string;
  icon: BenefitIcon;
};

const includedServices = [
  "Medical evaluation by a licensed provider.",
  "Compounded medication, if prescribed.",
  "Ongoing provider support.",
  "Home delivery with starter kit.",
] as const;

const tiers = [
  {
    id: "kickstart",
    name: "Kickstart",
    durationLabel: "1-Month Plan",
    durationMonths: 1,
  },
  {
    id: "momentum",
    name: "Momentum",
    durationLabel: "3-Month Plan",
    durationMonths: 3,
  },
  {
    id: "transform",
    name: "Transform",
    durationLabel: "6-Month Plan",
    durationMonths: 6,
  },
] as const;

function createPlan(
  tier: (typeof tiers)[number],
  monthlyPrice: number | null,
  approvalStatus: PricingApprovalStatus,
): PricingPlan {
  return {
    ...tier,
    monthlyPrice,
    totalPlanCost: null,
    billingFrequency: "unconfirmed",
    approvalStatus,
    includedServices,
    additionalFees: null,
    cta: qualificationCta,
  };
}

export const pricingSection = {
  id: "pricing",
  eyebrow: "Simple, transparent pricing",
  heading: "Invest in yourself.",
  headingAccent: "On your terms.",
  description:
    "Personalized medical care, treatment options and ongoing support — designed around your needs.",
  provisionalNote:
    "These monthly rates are provisional. Billing frequency and the total amount due are pending confirmation.",
  disclaimer:
    "Compounded medications are not FDA-approved. Treatment and prescriptions are subject to medical evaluation and provider approval.",
  medications: [
    {
      id: "semaglutide",
      name: "Compounded Semaglutide",
      startingMonthlyPrice: null,
      startingPriceStatus: "pending",
      pendingDetail: "Detailed plan pricing is pending confirmation.",
      plans: [
        createPlan(tiers[0], 139, "provisional"),
        createPlan(tiers[1], 129, "provisional"),
        createPlan(tiers[2], 119, "provisional"),
      ],
    },
    {
      id: "tirzepatide",
      name: "Compounded Tirzepatide",
      startingMonthlyPrice: 159,
      startingPriceStatus: "provisional",
      pendingDetail:
        "Detailed pricing for the 1-month, 3-month, and 6-month plans is pending confirmation.",
      plans: [
        createPlan(tiers[0], null, "pending"),
        createPlan(tiers[1], null, "pending"),
        createPlan(tiers[2], null, "pending"),
      ],
    },
  ] satisfies readonly MedicationPricing[],
  benefits: [
    { id: "virtual", label: "Virtual medical evaluations", icon: "laptop" },
    { id: "licensed", label: "Licensed U.S. providers", icon: "stethoscope" },
    { id: "delivery", label: "Home delivery", icon: "package" },
    { id: "checkins", label: "Weekly check-ins", icon: "calendar" },
    { id: "adjustments", label: "Provider-guided adjustments", icon: "sliders" },
    { id: "self-pay", label: "Self-pay, no insurance billing", icon: "shield" },
  ] satisfies readonly PricingBenefit[],
};

export function isPublishedPlan(
  plan: PricingPlan,
): plan is PricingPlan & { monthlyPrice: number } {
  return plan.monthlyPrice !== null && plan.approvalStatus !== "pending";
}

export function hasPublishedPlans(medication: MedicationPricing) {
  return medication.plans.length > 0 && medication.plans.every(isPublishedPlan);
}
