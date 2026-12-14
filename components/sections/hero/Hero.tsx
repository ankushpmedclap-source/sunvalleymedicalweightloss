import Image from "next/image";
import { ArrowRight, Laptop, Package, Stethoscope } from "lucide-react";
import { heroCopy, type HeroTrustIcon } from "@/content/hero";
import { HeroAnimation } from "./HeroAnimation";
import styles from "./Hero.module.scss";

const trustIcons: Record<
  HeroTrustIcon,
  typeof Stethoscope
> = {
  stethoscope: Stethoscope,
  laptop: Laptop,
  package: Package,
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

          <ul className={styles.trust}>
            {heroCopy.trust.map((item) => {
              const Icon = trustIcons[item.icon];

              return (
                <li
                  key={item.id}
                  className={styles.trustItem}
                  data-hero-trust-item
                >
                  <span className={styles.iconBadge} aria-hidden="true">
                    <Icon strokeWidth={1.5} />
                  </span>
                  <p className={styles.trustText}>
                    {item.lines.map((line, lineIndex) => (
                      <span key={line}>
                        {lineIndex > 0 ? <br /> : null}
                        {line}
                      </span>
                    ))}
                  </p>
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
