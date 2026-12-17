import Image from "next/image";
import {
  ArrowRight,
  ClipboardCheck,
  HeartHandshake,
  Star,
  Stethoscope,
} from "lucide-react";
import { heroCopy, type HeroHighlightIcon } from "@/content/hero";
import { HeroAnimation } from "./HeroAnimation";
import { HeroCareTeamTile } from "./HeroCareTeamTile";
import styles from "./Hero.module.scss";

const highlightIcons: Record<HeroHighlightIcon, typeof Star> = {
  stethoscope: Stethoscope,
  clipboard: ClipboardCheck,
  heart: HeartHandshake,
};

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

function SocialProof() {
  const { avatars, ratingLabel, trustedText } = heroCopy.socialProof;

  return (
    <div className={styles.socialProof} data-hero-copy-item>
      <div className={styles.avatarStack} aria-hidden="true">
        {avatars.map((avatar, index) => (
          <span
            key={avatar.src}
            className={styles.avatar}
            style={{ zIndex: index + 1 }}
          >
            <Image
              src={avatar.src}
              alt=""
              fill
              sizes="36px"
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
      <p className={styles.ratingText}>
        <span className={styles.stars} aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={13} strokeWidth={1.5} fill="currentColor" />
          ))}
        </span>
        <span className={styles.srOnly}>Rated </span>
        <strong>{ratingLabel}</strong>
        <span className={styles.ratingDivider} aria-hidden="true" />
        {trustedText}
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <HeroAnimation>
      <section className={styles.hero} data-hero aria-labelledby="hero-heading">
        <div className={styles.inner}>
          <div className={styles.top}>
            <div className={styles.copy}>
              <h1 id="hero-heading" className={styles.heading} data-hero-copy-item>
                {heroCopy.headingLines.map((line, index) => (
                  <span key={line} className={index === 1 ? styles.headingAccent : undefined}>
                    {line}
                  </span>
                ))}
              </h1>
              <p className={styles.description} data-hero-copy-item>
                {heroCopy.description}
              </p>
              <div className={styles.actions} data-hero-copy-item>
                <QualifyButton />
                <a className={styles.secondaryCta} href={heroCopy.secondaryCta.href}>
                  {heroCopy.secondaryCta.label}
                </a>
              </div>
              <SocialProof />
            </div>

            <ul className={styles.highlights} aria-label="Program highlights">
              {heroCopy.highlights.map((item) => {
                const Icon = highlightIcons[item.icon];

                return (
                  <li key={item.id} className={styles.highlight} data-hero-highlight>
                    <span className={styles.highlightIcon} aria-hidden="true">
                      <Icon strokeWidth={1.6} />
                    </span>
                    <span className={styles.highlightText}>
                      <strong>{item.lead}</strong> {item.rest}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <ul className={styles.tiles} aria-label="What you get with Sun Valley">
            {heroCopy.tiles.map((tile) => (
              <li
                key={tile.id}
                className={styles.tile}
                data-tone={tile.tone}
                data-hero-tile
              >
                {tile.id === "care-team" ? (
                  <HeroCareTeamTile tag={tile.tag} />
                ) : (
                  <>
                    <div className={styles.tileMedia}>
                      {tile.images.map((image) => (
                        <Image
                          key={image.src}
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          sizes="(max-width: 899px) 30vw, 12vw"
                          className={styles.tileImage}
                        />
                      ))}
                    </div>
                    <div className={styles.tileBody}>
                      <span className={styles.tileTag}>{tile.tag}</span>
                      <p className={styles.tileTitle}>{tile.title}</p>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </HeroAnimation>
  );
}
