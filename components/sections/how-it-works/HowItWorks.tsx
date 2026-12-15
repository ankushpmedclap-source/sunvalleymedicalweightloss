import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { howItWorksContent } from "@/content/how-it-works";
import { SectionMotion } from "@/components/motion/SectionMotion";
import styles from "./HowItWorks.module.scss";

function QualifyButton() {
  const { label, href } = howItWorksContent.cta;
  const className = `${styles.cta} btn-primary`;
  const content = (
    <>
      {label}
      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
    </>
  );

  if (href) {
    return (
      <a className={className} href={href}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} data-cta-status="pending">
      {content}
    </button>
  );
}

export function HowItWorks() {
  const { heading, description, steps } = howItWorksContent;

  return (
    <SectionMotion section="how-it-works">
      <section
        id="how-it-works"
        className={styles.section}
        data-hiw
        aria-labelledby="how-it-works-heading"
      >
        <div className={styles.intro}>
          <h2 id="how-it-works-heading" className={styles.heading}>
            {heading.map((line, index) => (
              <span className={styles.lineMask} key={line}>
                <span
                  className={
                    index === 1 ? styles.headingAccent : styles.headingLine
                  }
                  data-hiw-line
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <p className={styles.description} data-hiw-copy>
            {description}
          </p>

        </div>

        <div
          className={styles.viewport}
          data-hiw-viewport
          tabIndex={0}
          aria-label="Three steps"
        >
          <ol className={styles.track} data-hiw-track>
            {steps.map((step) => (
              <li key={step.step} className={styles.card} data-hiw-card>
                <p className={styles.step}>{step.step}</p>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <div className={styles.capsule}>
                  <div className={styles.photoMotion} data-hiw-photo>
                    <div className={styles.photoReveal} data-hiw-reveal>
                      {step.image ? (
                        <Image
                          src={step.image}
                          alt=""
                          fill
                          sizes="(max-width: 899px) 82vw, 440px"
                          className={styles.photo}
                        />
                      ) : (
                        <div className={styles.placeholder} aria-hidden="true" />
                      )}
                    </div>
                  </div>
                </div>
                <p className={styles.cardBody}>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div
          data-hiw-copy
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "32px",
            width: "100%",
          }}
        >
          <QualifyButton />
        </div>

      </section>
    </SectionMotion>
  );
}
