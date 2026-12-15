import { ArrowRight } from "lucide-react";
import { qualificationCta } from "@/config/cta";
import { SectionMotion } from "@/components/motion/SectionMotion";
import styles from "./FinalCta.module.scss";

function StartButton() {
  const content = (
    <>
      Start Your Journey
      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
    </>
  );

  if (qualificationCta.href) {
    return (
      <a className={`${styles.cta} btn-primary`} href={qualificationCta.href} data-cta-button>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={`${styles.cta} btn-primary`} data-cta-status="pending" data-cta-button>
      {content}
    </button>
  );
}

export function FinalCta() {
  return (
    <SectionMotion section="final-cta">
      <section id="start" className={styles.section} data-final-cta aria-labelledby="final-cta-heading">
        <div className={styles.media} data-cta-media aria-hidden="true" />
        <div
          className={styles.veil}
          data-cta-veil
          aria-hidden="true"
        />

        <div className={styles.content}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span className={styles.rule} data-cta-rule aria-hidden="true" />
              <span data-cta-eyebrow>Ready to get started?</span>
              <span className={styles.rule} data-cta-rule aria-hidden="true" />
            </p>
            <h2 id="final-cta-heading" className={styles.heading}>
              <span className={styles.lineMask}>
                <span className={styles.line} data-cta-line>
                  Your weight loss
                </span>
              </span>
              <span className={styles.lineMask}>
                <span className={styles.line} data-cta-line>
                  journey deserves
                </span>
              </span>
              <span className={styles.lineMask}>
                <span className={styles.line} data-cta-line>
                  expert care, <span className={styles.lineAccent} data-cta-accent>always.</span>
                </span>
              </span>
            </h2>
            <StartButton />
          </div>
        </div>
      </section>
    </SectionMotion>
  );
}
