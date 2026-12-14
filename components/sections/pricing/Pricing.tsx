"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  CalendarCheck,
  Laptop,
  Package,
  Pill,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { PricingAnimation } from "./PricingAnimation";
import { PricingCard } from "./PricingCard";
import {
  hasPublishedPlans,
  isPublishedPlan,
  pricingSection,
  type BenefitIcon,
  type MedicationId,
  type MedicationPricing,
} from "./pricing.data";
import styles from "./Pricing.module.scss";

const medicationIcons = {
  semaglutide: Syringe,
  tirzepatide: Pill,
} as const;

const benefitIcons: Record<BenefitIcon, typeof Laptop> = {
  laptop: Laptop,
  stethoscope: Stethoscope,
  package: Package,
  calendar: CalendarCheck,
  sliders: SlidersHorizontal,
  shield: ShieldCheck,
};

const enters = ["left", "up", "right"] as const;

function formatMonthlyPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function selectionMessage(medication: MedicationPricing) {
  if (hasPublishedPlans(medication)) {
    const prices = medication.plans
      .filter(isPublishedPlan)
      .map((plan) => `${plan.name} ${formatMonthlyPrice(plan.monthlyPrice)} per month`)
      .join(", ");
    return `${medication.name}. ${prices}.`;
  }

  if (medication.startingMonthlyPrice === null) {
    return `${medication.name}. ${medication.pendingDetail}`;
  }

  return `${medication.name}. Starting at ${formatMonthlyPrice(medication.startingMonthlyPrice)} per month. ${medication.pendingDetail}`;
}

export function Pricing() {
  const [medicationId, setMedicationId] = useState<MedicationId>("semaglutide");
  const [announcement, setAnnouncement] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef(new Map<MedicationId, HTMLButtonElement>());
  const previousId = useRef(medicationId);
  const medication =
    pricingSection.medications.find((item) => item.id === medicationId) ??
    pricingSection.medications[0];
  const published = hasPublishedPlans(medication);
  const publishedPlans = medication.plans.filter(isPublishedPlan);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (previousId.current === medicationId) return;
    previousId.current = medicationId;

    const figures = () => panel.querySelectorAll("[data-price-figure]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce) {
      const nodes = figures();
      gsap.killTweensOf(panel);
      gsap.killTweensOf(nodes);
      gsap.fromTo(
        panel,
        { y: 16 },
        { y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform" },
      );

      if (nodes.length) {
        gsap.fromTo(
          nodes,
          { yPercent: 80 },
          {
            yPercent: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "transform",
          },
        );
      }
    }

    return () => {
      const nodes = figures();
      gsap.killTweensOf(panel);
      gsap.killTweensOf(nodes);
      gsap.set(panel, { clearProps: "transform" });
      gsap.set(nodes, { clearProps: "transform" });
    };
  }, [medicationId]);

  function selectMedication(next: MedicationId) {
    if (next === medicationId) return;
    const nextMedication = pricingSection.medications.find((item) => item.id === next);
    setMedicationId(next);
    if (nextMedication) setAnnouncement(selectionMessage(nextMedication));
  }

  function onSelectorKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const order = pricingSection.medications.map((item) => item.id);
    const index = order.indexOf(medicationId);
    let nextIndex = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % order.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + order.length) % order.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = order.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = order[nextIndex];
    selectMedication(next);
    optionRefs.current.get(next)?.focus();
  }

  return (
    <PricingAnimation>
      <section
        id={pricingSection.id}
        className={styles.section}
        data-pricing
        aria-labelledby="pricing-heading"
      >
        <div className={styles.washSage} aria-hidden="true" />
        <div className={styles.washPeach} aria-hidden="true" />
        <div className={styles.inner}>
          <header className={styles.header}>
            <h2 id="pricing-heading" className={styles.heading}>
              <span className={styles.line} data-pricing-line>
                {pricingSection.heading}
              </span>
              <span className={styles.lineAccent} data-pricing-line>
                {pricingSection.headingAccent}
                <span className={styles.underline} data-pricing-underline aria-hidden="true" />
              </span>
            </h2>
            <p className={styles.description} data-pricing-description>
              {pricingSection.description}
            </p>
          </header>

          <div
            className={styles.selector}
            data-pricing-selector
            data-selected={medicationId}
            role="radiogroup"
            aria-label="Select a medication"
            onKeyDown={onSelectorKeyDown}
          >
            <span className={styles.indicator} aria-hidden="true" />
            {pricingSection.medications.map((item) => {
              const Icon = medicationIcons[item.id];
              const selected = item.id === medicationId;

              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    if (node) optionRefs.current.set(item.id, node);
                    else optionRefs.current.delete(item.id);
                  }}
                  id={`pricing-med-${item.id}`}
                  className={styles.option}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectMedication(item.id)}
                >
                  <Icon aria-hidden="true" strokeWidth={1.75} />
                  {item.name}
                </button>
              );
            })}
          </div>

          <p className={styles.srOnly} aria-live="polite">
            {announcement}
          </p>

          <div
            ref={panelRef}
            id="pricing-panel"
            className={styles.panel}
            role="region"
            aria-labelledby={`pricing-med-${medication.id}`}
          >
            {published ? (
              <>
                <ul className={styles.cards}>
                  {publishedPlans.map((plan, index) => (
                    <PricingCard key={plan.id} plan={plan} enter={enters[index] ?? "up"} />
                  ))}
                </ul>
                {medication.plans.some((plan) => plan.approvalStatus === "provisional") ? (
                  <p className={styles.note}>{pricingSection.provisionalNote}</p>
                ) : null}
              </>
            ) : (
              <StartingPrice medication={medication} />
            )}
          </div>

          <ul className={styles.trust} data-pricing-trust>
            {pricingSection.benefits.map((benefit, index) => {
              const Icon = benefitIcons[benefit.icon];

              return (
                <li key={benefit.id} className={styles.trustItem} data-pricing-benefit>
                  {index > 0 ? (
                    <span className={styles.separator} data-pricing-separator aria-hidden="true" />
                  ) : null}
                  <span className={styles.trustIcon} aria-hidden="true">
                    <Icon strokeWidth={1.75} />
                  </span>
                  <span className={styles.trustLabel}>{benefit.label}</span>
                </li>
              );
            })}
          </ul>

          <p className={styles.disclaimer}>{pricingSection.disclaimer}</p>
        </div>
      </section>
    </PricingAnimation>
  );
}

function StartingPrice({ medication }: { medication: MedicationPricing }) {
  const { label, href } = medication.plans[0]?.cta ?? { label: "Check If You Qualify", href: null };
  const className = `${styles.cta} ${styles.startingCta} btn-primary`;
  const content = (
    <>
      {label}
      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
    </>
  );

  return (
    <article className={styles.starting} aria-labelledby="pricing-starting-title">
      <h3 id="pricing-starting-title" className={styles.startingTitle}>
        {medication.name}
      </h3>
      {medication.startingMonthlyPrice !== null ? (
        <>
          <p className={styles.startingKicker}>Starting at</p>
          <p className={styles.price}>
            <span className={styles.amount}>
              <span className={styles.figure} data-price-figure>
                {formatMonthlyPrice(medication.startingMonthlyPrice)}
              </span>
            </span>
            <span className={styles.per}>/mo</span>
          </p>
          {medication.startingPriceStatus === "provisional" ? (
            <p className={styles.note}>This starting rate is provisional.</p>
          ) : null}
        </>
      ) : null}
      <p className={styles.startingDetail}>{medication.pendingDetail}</p>
      {href ? (
        <a className={className} href={href} aria-label={`${label} for ${medication.name}`}>
          {content}
        </a>
      ) : (
        <button
          type="button"
          className={className}
          aria-label={`${label} for ${medication.name}`}
          data-cta-status="pending"
        >
          {content}
        </button>
      )}
    </article>
  );
}
