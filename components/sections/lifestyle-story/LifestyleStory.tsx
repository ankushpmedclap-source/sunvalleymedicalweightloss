import Image from "next/image";
import {
  ArrowRight,
  CircleDollarSign,
  HeartHandshake,
  Pill,
  Stethoscope,
  Users,
  Video,
} from "lucide-react";
import { qualificationCta } from "@/config/cta";
import { lifestyleStory, type LifestyleBenefit } from "./lifestyleStory.data";
import { SectionMotion } from "@/components/motion/SectionMotion";
import styles from "./LifestyleStory.module.scss";

const benefitIcons = {
  health: HeartHandshake,
  providers: Stethoscope,
  consultations: Video,
  treatments: Pill,
  pricing: CircleDollarSign,
  support: Users,
} satisfies Record<LifestyleBenefit["id"], typeof Stethoscope>;

function QualifyButton() {
  const { label, href } = qualificationCta;
  const className = `${styles.cta} btn-primary`;
  const content = (
    <>
      {label}
      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
    </>
  );

  if (href) {
    return (
      <a className={className} href={href} data-story-cta>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} data-cta-status="pending" data-story-cta>
      {content}
    </button>
  );
}

export function LifestyleStory() {
  const { id, eyebrow, heading, headingAccent, description, portrait, benefits } = lifestyleStory;

  return (
    <SectionMotion section="lifestyle">
      <section
        id={id}
        className={styles.section}
        data-story
        aria-labelledby="lifestyle-heading"
      >
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.eyebrowRow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              <span className={styles.eyebrow}>{eyebrow}</span>
            </p>
            <h2 id="lifestyle-heading" className={styles.heading}>
              <span className={styles.lineMask}>
                <span className={styles.line} data-story-line>
                  {heading}
                </span>
              </span>
              <span className={styles.lineMask}>
                <span className={`${styles.line} ${styles.lineAccent}`} data-story-line>
                  {headingAccent}
                </span>
              </span>
            </h2>
            <p className={styles.description}>{description}</p>
            <ul className={styles.benefits}>
              {benefits.map((benefit) => {
                const Icon = benefitIcons[benefit.id];

                return (
                  <li key={benefit.id} className={styles.benefit} data-story-benefit>
                    <div className={styles.benefitHeader}>
                      <span className={styles.icon} aria-hidden="true">
                        <Icon strokeWidth={1.75} />
                      </span>
                      <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                    </div>
                    <p className={styles.benefitBody}>{benefit.description}</p>
                  </li>
                );
              })}
            </ul>
            <QualifyButton />
          </div>

          <div className={styles.portrait} data-story-frame>
            <div className={styles.parallax} data-story-parallax>
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                sizes="(max-width: 800px) 100vw, 46vw"
                className={styles.photo}
              />
            </div>
          </div>
        </div>
      </section>
    </SectionMotion>
  );
}
