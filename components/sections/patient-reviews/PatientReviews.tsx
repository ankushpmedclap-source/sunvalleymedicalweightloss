"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PatientReviewsAnimation } from "./PatientReviewsAnimation";
import { GoogleMark, ReviewItem, type AvatarTone } from "./ReviewItem";
import {
  mobilePreviewCount,
  mobileReviews,
  patientReviews,
  wallReviews,
} from "./patientReviews.data";
import styles from "./PatientReviews.module.scss";

const avatarCycle = ["sage", "peach", "champagne", "amber"] as const satisfies readonly AvatarTone[];

function toneFor(order: number): AvatarTone {
  return avatarCycle[(order - 1) % avatarCycle.length];
}

export function PatientReviews() {
  const [showAll, setShowAll] = useState(false);
  const wall = wallReviews();
  const readingOrder = mobileReviews();
  const preview = readingOrder.slice(0, mobilePreviewCount);
  const stacked = showAll ? readingOrder : preview;
  const columnA = wall.filter((review) => review.column === "a");
  const columnB = wall.filter((review) => review.column === "b");
  const canToggle = readingOrder.length > mobilePreviewCount;

  return (
    <PatientReviewsAnimation expanded={showAll}>
      <section
        id={patientReviews.id}
        className={styles.section}
        data-reviews
        aria-labelledby="reviews-heading"
      >
        <div className={styles.glow} data-reviews-glow aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />
        <p className={styles.mark} data-reviews-mark aria-hidden="true">
          “
        </p>
        <div className={showAll ? `${styles.layout} ${styles.layoutExpanded}` : styles.layout}>
          <div className={styles.intro}>
            <div className={styles.copy}>
              <h2 id="reviews-heading" className={styles.heading}>
                <span className={styles.lineMask}>
                  <span className={styles.line} data-reviews-line>
                    {patientReviews.heading}
                  </span>
                </span>
                <span className={styles.lineMask}>
                  <span className={`${styles.line} ${styles.lineAccent}`} data-reviews-line>
                    {patientReviews.headingAccent}
                  </span>
                </span>
                <svg
                  className={styles.underline}
                  data-reviews-underline
                  viewBox="0 0 220 16"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10 C 36 3, 74 14, 114 7 S 170 2, 216 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </h2>
              <p className={styles.description} data-reviews-copy>
                {patientReviews.description}
              </p>
              <p className={styles.google} data-reviews-google>
                <GoogleMark large />
                <span>{patientReviews.googleLabel}</span>
              </p>
              <p className={styles.disclosure}>{patientReviews.disclosure}</p>
              {canToggle ? (
                <button
                  type="button"
                  className={styles.showAll}
                  aria-expanded={showAll}
                  onClick={() => setShowAll((open) => !open)}
                >
                  {showAll ? (
                    "Show fewer reviews"
                  ) : (
                    <>
                      <span className={styles.labelDesktop}>Show all reviews</span>
                      <span className={styles.labelMobile}>Show more reviews</span>
                    </>
                  )}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.75} />
                </button>
              ) : null}
            </div>
          </div>

          <div className={showAll ? `${styles.rail} ${styles.railExpanded}` : styles.rail}>
            <div className={styles.column} data-review-col="a">
              {columnA.map((review) => (
                <ReviewItem key={review.id} review={review} tone={toneFor(review.order)} />
              ))}
            </div>
            <div className={styles.progress} data-review-progress aria-hidden="true">
              <span className={styles.progressTrack} />
              <span className={styles.progressFill} data-review-progress-fill />
              <span className={styles.progressMark} style={{ top: "18%" }} />
              <span className={styles.progressMark} style={{ top: "40%" }} />
              <span className={styles.progressMark} style={{ top: "62%" }} />
              <span className={styles.progressMark} style={{ top: "84%" }} />
              <span className={styles.progressDot} data-review-progress-dot />
            </div>
            <div className={`${styles.column} ${styles.columnB}`} data-review-col="b">
              {columnB.map((review) => (
                <ReviewItem key={review.id} review={review} tone={toneFor(review.order)} />
              ))}
            </div>
          </div>

          <div className={styles.stack}>
            {stacked.map((review) => (
              <ReviewItem key={`stack-${review.id}`} review={review} tone={toneFor(review.order)} />
            ))}
          </div>
        </div>
      </section>
    </PatientReviewsAnimation>
  );
}