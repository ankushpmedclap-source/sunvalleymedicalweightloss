import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Pill,
  Pipette,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { heroCopy, type HeroTrustIcon } from "@/content/hero";
import { HeroAnimation } from "./HeroAnimation";
import styles from "./Hero.module.scss";

const trustIcons: Record<HeroTrustIcon, typeof Pill> = {
  pill: Pill,
  pipette: Pipette,
  users: Users,
  refresh: RefreshCw,
  book: BookOpen,
};

const heroImages = {
  background: "/images/homepage/hero-background.webp",
  portrait: "/images/homepage/hero-woman-orange.webp",
  leaves: "/images/homepage/hero-leaves.webp",
} as const;

function QualifyButton() {
  const { label, href } = heroCopy.cta;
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

function DisplayTypography({ variant }: { variant: "rear" | "front" }) {
  const rear = variant === "rear";

  return (
    <div
      className={rear ? styles.typeRear : styles.typeFront}
      data-hero-parallax={variant}
      aria-hidden="true"
    >
      {heroCopy.displayLines.map((line, index) => {
        const visible = rear ? index < 2 : index >= 2;

        return (
          <div className={styles.lineMask} key={`${variant}-${index}`}>
            <span
              className={visible ? styles.line : styles.lineSpacer}
              data-hero-line={visible ? variant : undefined}
            >
              {line}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <HeroAnimation>
      <section
        className={styles.hero}
        data-hero
        aria-labelledby="hero-heading"
      >
        <div className={styles.bgParallax} data-hero-parallax="background">
          <div className={styles.bg} data-hero-bg>
            <Image
              src={heroImages.background}
              alt=""
              fill
              preload
              sizes="100vw"
              className={styles.bgImage}
            />
          </div>
        </div>

        <div className={styles.layout}>
          <a className={styles.logoLink} href="/" data-hero-logo>
            <Image
              src="/images/main-logo.png"
              alt="Sun Valley Medical Weight Loss"
              width={1774}
              height={887}
              preload
              sizes="(max-width: 899px) 42vw, 220px"
              className={styles.logo}
            />
          </a>
          <div className={styles.copy}>
            <div className={styles.socialProof} data-hero-copy-item>
              <div className={styles.avatarStack} aria-hidden="true">
                {heroCopy.socialProof.avatars.map((avatar, index) => (
                  <span
                    key={avatar.src}
                    className={styles.avatar}
                    style={{ zIndex: index + 1 }}
                  >
                    <Image
                      src={avatar.src}
                      alt=""
                      fill
                      sizes="38px"
                      className={styles.avatarImage}
                      style={{
                        objectPosition: avatar.objectPosition,
                        transformOrigin: avatar.transformOrigin,
                        transform: `scale(${avatar.scale})`,
                      }}
                    />
                  </span>
                ))}
              </div>
              <div className={styles.ratingBlock}>
                <div className={styles.ratingTop}>
                  <span className={styles.stars} aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        size={14}
                        strokeWidth={1.75}
                        fill="currentColor"
                      />
                    ))}
                  </span>
                  <span className={styles.ratingLabel}>
                    {heroCopy.socialProof.ratingLabel}
                  </span>
                </div>
                <p className={styles.trustedText}>
                  {heroCopy.socialProof.trustedText}
                </p>
              </div>
            </div>
            <h1
              id="hero-heading"
              className={styles.heading}
              data-hero-copy-item
            >
              {heroCopy.headingLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className={styles.description} data-hero-copy-item>
              {heroCopy.description}
            </p>
            <div data-hero-cta>
              <QualifyButton />
            </div>
          </div>

          <div className={styles.stage}>
            <p className={styles.srOnly}>{heroCopy.displayLines.join(" ")}</p>
            <DisplayTypography variant="rear" />
            <div
              className={styles.portraitParallax}
              data-hero-parallax="portrait"
            >
              <div className={styles.portrait} data-hero-portrait>
                <Image
                  src={heroImages.portrait}
                  alt=""
                  width={1024}
                  height={1536}
                  preload
                  sizes="(max-width: 899px) 78vw, (max-width: 1199px) 46vw, 34vw"
                  className={styles.portraitImage}
                  style={{ width: "auto", height: "100%" }}
                />
              </div>
            </div>
            <DisplayTypography variant="front" />
          </div>

          <ul className={styles.trust} aria-label="Program highlights">
            {heroCopy.trust.map((item) => {
              const Icon = trustIcons[item.icon];

              return (
                <li
                  key={item.id}
                  className={styles.trustItem}
                  data-tone={item.tone}
                  data-hero-trust-item
                >
                  <span className={styles.iconBadge} aria-hidden="true">
                    <Icon strokeWidth={1.65} />
                  </span>
                  <span className={styles.trustText}>{item.label}</span>
                </li>
              );
            })}
          </ul>

          <div
            className={`${styles.leaf} ${styles.leafTop}`}
            data-hero-parallax="leaf"
            aria-hidden="true"
          >
            <div className={styles.leafMotion} data-hero-leaf>
              <Image
                src={heroImages.leaves}
                alt=""
                width={326}
                height={293}
                sizes="32vw"
                className={styles.leafImage}
              />
            </div>
          </div>
          <div
            className={`${styles.leaf} ${styles.leafBottom}`}
            data-hero-parallax="leaf"
            aria-hidden="true"
          >
            <div className={styles.leafMotion} data-hero-leaf>
              <Image
                src={heroImages.leaves}
                alt=""
                width={326}
                height={293}
                sizes="48vw"
                className={styles.leafImage}
              />
            </div>
          </div>
        </div>
      </section>
    </HeroAnimation>
  );
}
