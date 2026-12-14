import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { qualificationCta } from "@/config/cta";
import { FinalCtaAnimation } from "./FinalCtaAnimation";
import { finalPortraits, type FinalPortrait } from "./finalCta.data";
import styles from "./FinalCta.module.scss";

function StartButton() {
  const content = (
    <>
      <span>Start Your Journey</span>
      <span className={styles.arrow} aria-hidden="true">
        <ArrowRight size={18} strokeWidth={1.75} />
      </span>
    </>
  );

  if (qualificationCta.href) {
    return (
      <a className={styles.cta} href={qualificationCta.href} data-cta-button>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={styles.cta} data-cta-status="pending" data-cta-button>
      {content}
    </button>
  );
}

function Portrait({ portrait }: { portrait: FinalPortrait }) {
  return (
    <div className={styles.slot}>
      <div className={styles.motion} data-cta-motion={portrait.side}>
        <div className={styles.drift} data-cta-drift={portrait.depth}>
          <figure className={`${styles.panel} ${styles[portrait.tone]}`}>
            <Image
              src={portrait.image}
              alt={portrait.name}
              fill
              sizes="(max-width: 800px) 24vw, 16vw"
              className={styles.photo}
              style={{ objectPosition: portrait.objectPosition }}
            />
          </figure>
        </div>
      </div>
    </div>
  );
}

export function FinalCta() {
  const left = finalPortraits.filter((portrait) => portrait.side === "left");
  const right = finalPortraits.filter((portrait) => portrait.side === "right");

  return (
    <FinalCtaAnimation>
      <section id="start" className={styles.section} data-final-cta aria-labelledby="final-cta-heading">
        <div className={styles.stage}>
          <div className={styles.side}>
            {left.map((portrait) => (
              <Portrait key={portrait.id} portrait={portrait} />
            ))}
          </div>

          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span className={styles.rule} data-cta-rule aria-hidden="true" />
              <span data-cta-eyebrow>Ready to get started?</span>
              <span className={styles.rule} data-cta-rule aria-hidden="true" />
            </p>
            <h2 id="final-cta-heading" className={styles.heading}>
              <span className={styles.lineMask}>
                <span className={styles.line} data-cta-line>
                  Your weight loss journey
                </span>
              </span>
              <span className={styles.lineMask}>
                <span className={styles.line} data-cta-line>
                  deserves expert care,
                </span>
              </span>
              <span className={styles.lineMask}>
                <span className={`${styles.line} ${styles.lineAccent}`} data-cta-line>
                  always.
                </span>
              </span>
            </h2>
            <StartButton />
          </div>

          <div className={styles.side}>
            {right.map((portrait) => (
              <Portrait key={portrait.id} portrait={portrait} />
            ))}
          </div>
        </div>
      </section>
    </FinalCtaAnimation>
  );
}
