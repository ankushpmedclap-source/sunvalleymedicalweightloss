"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { SectionMotion } from "@/components/motion/SectionMotion";
import { careTeam, type CareProvider } from "./careTeam.data";
import styles from "./CareTeam.module.scss";

const MOVE_KEYS = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"];

function ProfileLink({ provider }: { provider: CareProvider }) {
  const label = (
    <>
      View Profile
      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
    </>
  );

  if (provider.profileHref) {
    return (
      <a className={styles.profile} href={provider.profileHref}>
        {label}
      </a>
    );
  }

  return (
    <button type="button" className={styles.profile} aria-disabled="true">
      {label}
    </button>
  );
}

export function CareTeam() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const finePointer = useRef(false);
  const [activeId, setActiveId] = useState(careTeam[0]?.id ?? "");

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      finePointer.current = media.matches;
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const onGalleryKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!MOVE_KEYS.includes(event.key)) return;

    const triggers = Array.from(
      galleryRef.current?.querySelectorAll<HTMLButtonElement>("[data-care-trigger]") ?? [],
    );
    const index = triggers.findIndex((node) => node === document.activeElement);
    if (index < 0) return;

    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % triggers.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + triggers.length - 1) % triggers.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = triggers.length - 1;

    const id = triggers[next]?.dataset.providerId;
    if (id) setActiveId(id);
    triggers[next]?.focus();
  };

  return (
    <SectionMotion section="care-team">
      <section id="care-team" className={styles.section} data-care-team aria-labelledby="care-team-heading">
        <div className={styles.intro}>
          <div>
            <h2 id="care-team-heading" className={styles.heading}>
              <span className={styles.lineMask}>
                <span className={styles.line} data-care-line>
                  Meet the people
                </span>
              </span>
              <span className={styles.lineMask}>
                <span className={`${styles.line} ${styles.lineAccent}`} data-care-line>
                  behind your care.
                </span>
              </span>
            </h2>
          </div>
          <p className={styles.description} data-care-copy>
            Personalized medical care guided by licensed healthcare providers who support your weight loss journey.
          </p>
        </div>

        <div
          ref={galleryRef}
          className={styles.gallery}
          data-care-gallery
          role="group"
          aria-label="Care team"
          onKeyDown={onGalleryKeyDown}
        >
          {careTeam.map((provider) => {
            const active = provider.id === activeId;
            const detailsId = `${provider.id}-details`;
            const label = provider.name || "Care provider";

            return (
              <article
                key={provider.id}
                className={active ? `${styles.panel} ${styles.isActive}` : styles.panel}
                data-care-panel
                onMouseEnter={() => {
                  if (finePointer.current) setActiveId(provider.id);
                }}
              >
                <div className={styles.media} data-care-media>
                  <button
                    type="button"
                    className={styles.trigger}
                    data-care-trigger
                    data-provider-id={provider.id}
                    aria-expanded={active}
                    aria-controls={detailsId}
                    onClick={() => setActiveId(provider.id)}
                  >
                    <span className={styles.srOnly}>{label}</span>
                  </button>
                  <div className={styles.mask}>
                    <div className={styles.frame} data-care-frame>
                      {provider.image ? (
                        <Image
                          src={provider.image}
                          alt=""
                          fill
                          sizes="(max-width: 800px) 100vw, 40vw"
                          className={styles.photo}
                          style={{ objectPosition: provider.objectPosition }}
                        />
                      ) : (
                        <div className={styles.fallback} />
                      )}
                    </div>
                  </div>
                  <div className={styles.shade} aria-hidden="true" />
                  <div className={styles.rail} aria-hidden="true">
                    <p className={styles.railName}>{label}</p>
                    <span className={styles.expandIcon}>
                      <Plus size={14} strokeWidth={1.75} />
                    </span>
                  </div>
                </div>

                <div className={styles.details} id={detailsId}>
                  {provider.name ? <h3 className={styles.name}>{provider.name}</h3> : null}
                  {provider.qualifications ? <p className={styles.meta}>{provider.qualifications}</p> : null}
                  {provider.specialty ? <p className={styles.specialty}>{provider.specialty}</p> : null}
                  <ProfileLink provider={provider} />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SectionMotion>
  );
}
