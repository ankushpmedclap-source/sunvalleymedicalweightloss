import { ArrowRight, CircleCheck, Crown, Leaf, Zap } from "lucide-react";
import type { PricingPlan } from "./pricing.data";
import styles from "./Pricing.module.scss";

const planIcons = {
  kickstart: Leaf,
  momentum: Zap,
  transform: Crown,
} as const;

const billingLabels = {
  monthly: "Billed monthly",
  "per-plan": "Billed per plan",
} as const;

function formatMonthlyPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PricingCard({
  plan,
  enter,
}: {
  plan: PricingPlan & { monthlyPrice: number };
  enter: "left" | "up" | "right";
}) {
  const Icon = planIcons[plan.id];
  const featured = plan.id === "momentum";
  const { label, href } = plan.cta;
  const className = featured ? `${styles.cta} btn-primary` : `${styles.cta} ${styles.ctaOutline}`;
  const content = (
    <>
      {label}
      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
    </>
  );

  return (
    <li className={styles.cardSlot} data-pricing-card data-enter={enter}>
      <article
        className={featured ? `${styles.card} ${styles.cardFeatured}` : styles.card}
        aria-labelledby={`pricing-plan-${plan.id}`}
      >
        <div className={styles.cardHead}>
          <span
            className={
              featured
                ? `${styles.planIcon} ${styles.iconForest}`
                : plan.id === "transform"
                  ? `${styles.planIcon} ${styles.iconPeach}`
                  : `${styles.planIcon} ${styles.iconSage}`
            }
            aria-hidden="true"
          >
            <Icon strokeWidth={1.75} />
          </span>
          <div>
            <h3 id={`pricing-plan-${plan.id}`} className={styles.planName}>
              {plan.name}
            </h3>
            <p className={styles.duration}>{plan.durationLabel}</p>
          </div>
        </div>
        <p className={styles.price}>
          <span className={styles.amount}>
            <span className={styles.figure} data-price-figure>
              {formatMonthlyPrice(plan.monthlyPrice)}
            </span>
          </span>
          <span className={styles.per}>/mo</span>
        </p>
        {plan.totalPlanCost !== null ? (
          <p className={styles.total}>
            Total plan cost {formatMonthlyPrice(plan.totalPlanCost)}
          </p>
        ) : null}
        {plan.billingFrequency !== "unconfirmed" ? (
          <p className={styles.billing}>{billingLabels[plan.billingFrequency]}</p>
        ) : null}
        <ul className={styles.features}>
          {plan.includedServices.map((service) => (
            <li key={service} className={styles.feature} data-pricing-feature>
              <CircleCheck className={styles.check} data-pricing-check aria-hidden="true" strokeWidth={1.75} />
              <span>{service}</span>
            </li>
          ))}
        </ul>
        {href ? (
          <a className={className} href={href} aria-label={`${label} for ${plan.name}`}>
            {content}
          </a>
        ) : (
          <button
            type="button"
            className={className}
            aria-label={`${label} for ${plan.name}`}
            data-cta-status="pending"
          >
            {content}
          </button>
        )}
      </article>
    </li>
  );
}
