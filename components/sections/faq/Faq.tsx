import Image from "next/image";
import { faqContent } from "./faq.data";
import { FaqAccordion } from "./FaqAccordion";
import { SectionMotion } from "@/components/motion/SectionMotion";
import styles from "./Faq.module.scss";

export function Faq() {
  return (
    <SectionMotion section="faq">
      <section
        id={faqContent.id}
        className={styles.section}
        data-faq
        aria-labelledby="faq-heading"
      >
        <div className={styles.inner}>
          <div className={styles.mediaCol}>
            <div className={styles.mediaSticky}>
              <div className={styles.mediaFrame} data-faq-media>
                <Image
                  src={faqContent.image.src}
                  alt={faqContent.image.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 44vw"
                  className={styles.photo}
                  data-faq-photo
                />
              </div>
            </div>
          </div>

          <div className={styles.contentCol}>
            <header className={styles.header}>
              <p className={styles.eyebrowRow} data-faq-eyebrow>
                <span className={styles.eyebrowRule} aria-hidden="true" />
                <span className={styles.eyebrow}>{faqContent.eyebrow}</span>
              </p>

              <h2 id="faq-heading" className={styles.heading}>
                <span className={styles.lineMask}>
                  <span className={styles.line} data-faq-line>
                    {faqContent.headingLine1}
                  </span>
                </span>
                <span className={styles.lineMask}>
                  <span className={`${styles.line} ${styles.lineAccent}`} data-faq-line>
                    {faqContent.headingLine2}
                  </span>
                </span>
              </h2>
            </header>

            <FaqAccordion items={faqContent.items} />
          </div>
        </div>
      </section>
    </SectionMotion>
  );
}
