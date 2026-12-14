import type { PatientReview } from "./patientReviews.data";
import { patientReviews } from "./patientReviews.data";
import styles from "./PatientReviews.module.scss";

const avatarTones = {
  sage: styles.avatarSage,
  peach: styles.avatarPeach,
  champagne: styles.avatarChampagne,
  amber: styles.avatarAmber,
} as const;

export type AvatarTone = keyof typeof avatarTones;

export function GoogleMark({ large = false }: { large?: boolean }) {
  return (
    <svg
      className={large ? `${styles.googleMark} ${styles.googleMarkLarge}` : styles.googleMark}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.3 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 14.4c-.2-.7-.4-1.4-.4-2.4s.1-1.7.4-2.4V6.5H1.4C.5 8.3 0 10.1 0 12s.5 3.7 1.4 5.5l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.1 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8z"
      />
    </svg>
  );
}

export function ReviewItem({
  review,
  tone,
}: {
  review: PatientReview;
  tone: AvatarTone;
}) {
  return (
    <article
      className={styles.review}
      data-review
      data-approved={review.publicationApproved ? "true" : "false"}
    >
      <header className={styles.reviewHead}>
        <span className={`${styles.avatar} ${avatarTones[tone]}`} aria-hidden="true">
          {review.initials}
        </span>
        <div className={styles.identity}>
          <a
            className={styles.name}
            href={review.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {review.name}
          </a>
          <p className={styles.meta}>
            <span>{review.reviewAge}</span>
            {review.isExcerpt ? <span className={styles.excerpt}>Excerpt</span> : null}
          </p>
        </div>
        <a
          className={styles.source}
          href={review.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${patientReviews.reviewSourceLabel} review by ${review.name}`}
        >
          <GoogleMark />
          <span>{patientReviews.reviewSourceLabel}</span>
        </a>
      </header>
      <p className={styles.quote}>
        <span className={styles.quoteMark} data-review-quote aria-hidden="true">
          “
        </span>
        {review.text}
      </p>
      <span className={styles.rule} data-review-rule aria-hidden="true" />
    </article>
  );
}
