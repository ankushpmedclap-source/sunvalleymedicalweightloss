import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { medicationShowcase } from "./medicationShowcase.data";
import { MedicationShowcaseAnimation } from "./MedicationShowcaseAnimation";
import styles from "./MedicationShowcase.module.scss";

function Words({ words, accent = false }: { words: string[]; accent?: boolean }) {
  return words.map((word, index) => (
    <span className={styles.wordMask} key={`${word}-${index}`}>
      <span
        className={accent ? styles.accentWord : styles.word}
        data-med-word
      >
        {word}
      </span>
    </span>
  ));
}

function LearnMore({ label, href }: { label: string; href: string | null }) {
  const content = (
    <>
      {label}
      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
    </>
  );

  if (href) {
    return (
      <a className={`${styles.cta} btn-primary`} href={href} data-med-cta>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={`${styles.cta} btn-primary`} data-med-cta>
      {content}
    </button>
  );
}

export function MedicationShowcase() {
  const {
    headingLead,
    headingAccent,
    description,
    disclaimer,
    logo,
    medications,
  } = medicationShowcase;

  return (
    <MedicationShowcaseAnimation>
      <section
        id="medications"
        className={styles.section}
        data-med
        aria-labelledby="medication-heading"
      >
        <div className={styles.texture} data-med-texture aria-hidden="true" />
        <div className={styles.lightChampagne} data-med-light aria-hidden="true" />
        <div className={styles.lightSage} data-med-light aria-hidden="true" />
        <div className={styles.edgeLeft} data-med-edge aria-hidden="true" />
        <div className={styles.edgeRight} data-med-edge aria-hidden="true" />
        <div className={styles.centerMark} data-med-center aria-hidden="true" />

        <div className={styles.inner}>
          <div className={styles.intro}>
            <h2 id="medication-heading" className={styles.heading}>
              <span className={styles.headingLine}>
                <Words words={headingLead} />
              </span>
              <span className={styles.accentLine}>
                <Words words={headingAccent} accent />
                <svg
                  className={styles.underline}
                  data-med-underline
                  viewBox="0 0 180 14"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9 C 28 3, 52 13, 88 7 S 142 2, 177 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className={styles.description} data-med-intro>
              {description}
            </p>
          </div>

          <div className={styles.composition}>
            <div className={styles.cards}>
              {medications.map((medication) => (
                <article
                  key={medication.id}
                  className={styles.card}
                  data-med-card
                  aria-labelledby={`${medication.id}-title`}
                >
                  <div
                    className={styles.cardBg}
                    data-med-card-bg
                    data-tone={medication.tone}
                  />
                  <div className={styles.copy}>
                    <p className={styles.badge} data-med-badge>
                      {medication.badge}
                    </p>
                    <h3
                      id={`${medication.id}-title`}
                      className={styles.title}
                      data-med-title
                    >
                      {medication.title}
                    </h3>
                    <p className={styles.body} data-med-body>
                      {medication.description}
                    </p>
                    <LearnMore
                      label={medication.cta.label}
                      href={medication.cta.href}
                    />
                  </div>
                  <div className={styles.product}>
                    <span className={styles.land} data-med-land aria-hidden="true" />
                  </div>
                </article>
              ))}
            </div>

            <div className={styles.vialLayer} data-med-vial-layer aria-hidden="true">
              {medications.map((medication) => (
                <div className={styles.vialSlot} key={medication.id}>
                  <div className={styles.vial} data-med-vial>
                    <div className={styles.shadow} data-med-shadow />
                    <div className={styles.vialParallax} data-med-depth="vial">
                      {medication.image ? (
                        <Image
                          src={medication.image}
                          alt=""
                          fill
                          sizes="240px"
                          className={styles.vialImage}
                        />
                      ) : (
                        <div className={styles.vialArt} data-cap={medication.cap}>
                          <span className={styles.cap} />
                          <span className={styles.glass}>
                            <Image
                              src={logo}
                              alt=""
                              width={120}
                              height={60}
                              className={styles.logo}
                            />
                            <span className={styles.preview}>Preview</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className={styles.disclaimer} data-med-disclaimer>
            {disclaimer}
          </p>
        </div>
      </section>
    </MedicationShowcaseAnimation>
  );
}
