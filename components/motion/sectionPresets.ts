"use client";

import gsap from "gsap";
import {
  createRevealTimeline,
  revealFadeUp,
  revealLines,
  revealScaleRule,
  revealSideCards,
} from "./reveal";

export type SectionMotionName =
  | "how-it-works"
  | "trust"
  | "lifestyle"
  | "pricing"
  | "care-team"
  | "final-cta"
  | "faq";

function addScrollScrubY(
  trigger: HTMLElement,
  target: HTMLElement,
  fromY: number,
  toY: number,
  scrub: boolean | number,
) {
  gsap.fromTo(
    target,
    { y: fromY },
    {
      y: toY,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub,
      },
    },
  );
}

function setupHowItWorks(root: HTMLElement, mm: gsap.MatchMedia) {
  const section = root.querySelector<HTMLElement>("[data-hiw]");
  const viewport = root.querySelector<HTMLElement>("[data-hiw-viewport]");
  const progress = root.querySelector<HTMLElement>("[data-hiw-progress]");
  if (!section) return;

  mm.add(
    {
      reduce: "(prefers-reduced-motion: reduce)",
      desktop: "(min-width: 900px)",
      mobile: "(max-width: 899px)",
    },
    (context) => {
      const reduce = Boolean(context.conditions?.reduce);
      const desktop = Boolean(context.conditions?.desktop);
      if (reduce) {
        if (progress) {
          gsap.set(progress, { scaleX: 1, transformOrigin: "left center" });
        }
        return;
      }

      const cards = root.querySelectorAll<HTMLElement>("[data-hiw-card]");
      const reveals = root.querySelectorAll<HTMLElement>("[data-hiw-reveal]");
      const entrance = createRevealTimeline(section, "top 78%");

      revealLines(entrance, "[data-hiw-line]", 0, {
        yPercent: desktop ? 132 : 40,
        duration: desktop ? 0.85 : 0.6,
        stagger: 0.12,
        ease: "power4.out",
      });

      revealFadeUp(entrance, "[data-hiw-copy]", "-=0.38", {
        y: desktop ? 18 : 10,
        duration: 0.6,
        stagger: 0.08,
      });

      revealSideCards(entrance, cards, 0.28, {
        xOffset: desktop ? 72 : 42,
        centerY: desktop ? 28 : 18,
        duration: desktop ? 0.85 : 0.65,
        stagger: 0.1,
      });

      if (reveals.length) {
        entrance.fromTo(
          reveals,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.32,
        );
      }

      if (!desktop) {
        if (!viewport || !progress) return;

        const update = () => {
          const max = viewport.scrollWidth - viewport.clientWidth;
          const value = max > 1 ? viewport.scrollLeft / max : 1;
          gsap.set(progress, {
            scaleX: value,
            transformOrigin: "left center",
          });
        };

        update();
        viewport.addEventListener("scroll", update, { passive: true });
        return () => viewport.removeEventListener("scroll", update);
      }

      if (progress) {
        gsap.set(progress, { scaleX: 1, transformOrigin: "left center" });
      }
    },
  );
}

function setupTrustStrip(root: HTMLElement, mm: gsap.MatchMedia) {
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const entrance = createRevealTimeline(
      root.querySelector("[data-trust]") ?? root,
      "top 85%",
    );

    entrance.fromTo(
      "[data-trust-icon]",
      { autoAlpha: 0, scale: 0.85 },
      { autoAlpha: 1, scale: 1, duration: 0.75, stagger: 0.1, clearProps: "transform" },
      0,
    );

    revealFadeUp(entrance, "[data-trust-copy]", 0.2, {
      y: 16,
      duration: 0.7,
      stagger: 0.1,
    });

    revealScaleRule(entrance, "[data-trust-rule]", "y", 0.15, {
      duration: 0.65,
      stagger: 0.1,
      origin: "top center",
    });
  });
}

function setupLifestyleStory(root: HTMLElement, mm: gsap.MatchMedia) {
  const section = root.querySelector<HTMLElement>("[data-story]");
  const frame = root.querySelector<HTMLElement>("[data-story-frame]");
  const parallax = root.querySelector<HTMLElement>("[data-story-parallax]");
  if (!section || !frame || !parallax) return;

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const lines = root.querySelectorAll<HTMLElement>("[data-story-line]");
    const benefits = root.querySelectorAll<HTMLElement>("[data-story-benefit]");
    const separators = root.querySelectorAll<HTMLElement>("[data-story-separator]");
    const cta = root.querySelector<HTMLElement>("[data-story-cta]");

    gsap.set(lines, { y: 0, yPercent: 0, clearProps: "transform" });
    gsap.set(frame, { xPercent: 0, autoAlpha: 1, clearProps: "visibility,opacity" });

    const tl = createRevealTimeline(section, "top 78%");

    tl.fromTo(
      lines,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.8, stagger: 0.12, ease: "power2.out" },
      0,
    );

    revealFadeUp(tl, benefits, 0.2, { y: 16, duration: 0.7, stagger: 0.12 });

    if (separators.length) {
      revealScaleRule(tl, separators, "y", 0.28, {
        duration: 0.55,
        stagger: 0.12,
        origin: "top center",
      });
    }

    if (cta) {
      revealFadeUp(tl, cta, 0.45, { y: 14, duration: 0.7 });
    }

    gsap.fromTo(
      frame,
      { xPercent: 8 },
      {
        xPercent: 0,
        duration: 1.05,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      },
    );

    addScrollScrubY(section, parallax, 28, -28, true);
  });
}

function setupPricing(root: HTMLElement, mm: gsap.MatchMedia) {
  const section = root.querySelector<HTMLElement>("[data-pricing]");
  if (!section) return;

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const lines = root.querySelectorAll("[data-pricing-line]");
    const rules = root.querySelectorAll<HTMLElement>("[data-pricing-rule]");
    const description = root.querySelector<HTMLElement>("[data-pricing-description]");
    const selector = root.querySelector<HTMLElement>("[data-pricing-selector]");
    const benefits = root.querySelectorAll("[data-pricing-benefit]");
    const separators = root.querySelectorAll("[data-pricing-separator]");

    const headerTl = createRevealTimeline(section, "top 78%");
    headerTl.fromTo(
      lines,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.75, stagger: 0.12, ease: "power2.out" },
      0,
    );

    if (rules.length) {
      revealScaleRule(headerTl, rules, "x", 0, { duration: 0.7, origin: "center" });
    }

    if (selector) {
      revealFadeUp(headerTl, selector, 0.12, { y: 16, duration: 0.7 });
    }

    if (description) {
      revealFadeUp(headerTl, description, 0.18, { y: 12, duration: 0.7 });
    }

    const narrow = window.matchMedia("(max-width: 900px)").matches;
    const cards = root.querySelectorAll<HTMLElement>("[data-pricing-card]");
    const features = root.querySelectorAll("[data-pricing-feature]");
    const checks = root.querySelectorAll("[data-pricing-check]");

    const cardsTl = createRevealTimeline(section, "top 72%");

    cards.forEach((card, index) => {
      const enter = card.dataset.enter;
      const x = narrow ? 0 : enter === "left" ? -48 : enter === "right" ? 48 : 0;
      const y = !narrow && enter === "up" ? 42 : narrow ? 18 : 24;

      cardsTl.fromTo(
        card,
        { autoAlpha: 0, x, y },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
        },
        index * 0.08,
      );
    });

    if (features.length) {
      cardsTl.fromTo(
        features,
        { y: 10 },
        {
          y: 0,
          duration: 0.55,
          stagger: 0.035,
          ease: "power2.out",
          clearProps: "transform",
        },
        0.2,
      );
    }

    if (checks.length) {
      cardsTl.fromTo(
        checks,
        { scale: 0.65 },
        {
          scale: 1,
          duration: 0.4,
          stagger: 0.035,
          ease: "power2.out",
          transformOrigin: "center",
          clearProps: "transform",
        },
        0.22,
      );
    }

    const trustTrigger = root.querySelector("[data-pricing-trust]") ?? section;
    if (benefits.length || separators.length) {
      const trustTl = createRevealTimeline(trustTrigger, "top 88%");
      if (benefits.length) {
        revealFadeUp(trustTl, benefits, 0, { y: 12, duration: 0.6, stagger: 0.06 });
      }
      if (separators.length) {
        revealScaleRule(trustTl, separators, "y", 0, {
          duration: 0.45,
          stagger: 0.06,
          origin: "top center",
        });
      }
    }
  });
}

function playCareTeamEntrance(section: HTMLElement, layout: "row" | "stack") {
  const gallery = section.querySelector<HTMLElement>("[data-care-gallery]");
  const lines = section.querySelectorAll<HTMLElement>("[data-care-line]");
  const copy = section.querySelector<HTMLElement>("[data-care-copy]");
  const frames = section.querySelectorAll<HTMLElement>("[data-care-frame]");
  const panels = section.querySelectorAll<HTMLElement>("[data-care-panel]");
  const medias = section.querySelectorAll<HTMLElement>("[data-care-media]");

  if (!gallery || panels.length === 0) return;

  gallery.dataset.careMotion = "playing";
  gsap.set(frames, { yPercent: 108 });

  if (layout === "row") {
    gsap.set(panels, { flexGrow: 1 });
  } else {
    gsap.set(medias, { height: "7.5rem" });
  }

  const timeline = createRevealTimeline(section, "top 78%", () => {
    gsap.set(frames, { clearProps: "transform" });
    gsap.set(panels, { clearProps: "flexGrow" });
    gsap.set(medias, { clearProps: "height" });
    gsap.set([copy, ...lines].filter(Boolean), { clearProps: "all" });
    delete gallery.dataset.careMotion;
  });

  revealLines(timeline, lines, 0, { yPercent: 132, duration: 0.72, stagger: 0.08 });

  if (copy) {
    revealFadeUp(timeline, copy, 0.22, { y: 16, duration: 0.6 });
  }

  timeline.to(frames, { yPercent: 0, duration: 0.85, stagger: 0.09 }, 0.3);

  if (layout === "row") {
    timeline.to(
      panels,
      {
        flexGrow: (index) => (index === 0 ? 40 : 15),
        duration: 0.75,
        ease: "power3.inOut",
      },
      0.95,
    );
  } else {
    timeline.to(
      medias,
      {
        height: (index) => (index === 0 ? "22rem" : "5.75rem"),
        duration: 0.75,
        ease: "power3.inOut",
      },
      0.95,
    );
  }

  return () => {
    delete gallery.dataset.careMotion;
  };
}

function setupCareTeam(root: HTMLElement, mm: gsap.MatchMedia) {
  const section = root.querySelector<HTMLElement>("[data-care-team]");
  if (!section) return;

  mm.add("(min-width: 801px) and (prefers-reduced-motion: no-preference)", () =>
    playCareTeamEntrance(section, "row"),
  );

  mm.add("(max-width: 800px) and (prefers-reduced-motion: no-preference)", () =>
    playCareTeamEntrance(section, "stack"),
  );
}

function setupFinalCta(root: HTMLElement, mm: gsap.MatchMedia) {
  const section = root.querySelector<HTMLElement>("[data-final-cta]");
  const media = root.querySelector<HTMLElement>("[data-cta-media]");
  const veil = root.querySelector<HTMLElement>("[data-cta-veil]");
  if (!section || !media || !veil) return;

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const rules = section.querySelectorAll<HTMLElement>("[data-cta-rule]");
    const eyebrow = section.querySelector<HTMLElement>("[data-cta-eyebrow]");
    const lines = section.querySelectorAll<HTMLElement>("[data-cta-line]");
    const accent = section.querySelector<HTMLElement>("[data-cta-accent]");
    const button = section.querySelector<HTMLElement>("[data-cta-button]");

    const reveal = createRevealTimeline(section, "top 82%");

    reveal
      .fromTo(media, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.0, ease: "power2.out" }, 0)
      .fromTo(veil, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 0.15);

    revealScaleRule(reveal, rules, "x", 0.35, { duration: 0.45, origin: "center" });

    if (eyebrow) {
      revealFadeUp(reveal, eyebrow, 0.48, { y: 8, duration: 0.4 });
    }

    revealLines(reveal, lines, 0.55, { yPercent: 132, duration: 0.55, stagger: 0.12 });

    if (accent) {
      reveal.fromTo(accent, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.95);
    }

    if (button) {
      revealFadeUp(reveal, button, 1.05, { y: 20, duration: 0.5 });
    }
  });
}

function setupFaq(root: HTMLElement, mm: gsap.MatchMedia) {
  const section = root.querySelector<HTMLElement>("[data-faq]");
  if (!section) return;

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const media = section.querySelector<HTMLElement>("[data-faq-media]");
    const photo = section.querySelector<HTMLElement>("[data-faq-photo]");
    const eyebrow = section.querySelector<HTMLElement>("[data-faq-eyebrow]");
    const lines = section.querySelectorAll<HTMLElement>("[data-faq-line]");
    const items = section.querySelectorAll<HTMLElement>("[data-faq-item]");

    const tl = createRevealTimeline(section, "top 80%", () => {
      if (media) gsap.set(media, { clearProps: "clipPath,opacity,visibility,transform" });
      if (photo) gsap.set(photo, { clearProps: "transform" });
    });

    if (media) {
      tl.fromTo(
        media,
        { clipPath: "inset(8% 0% 8% 0% round 22px)", autoAlpha: 0 },
        { clipPath: "inset(0% 0% 0% 0% round 22px)", autoAlpha: 1, duration: 1.0 },
        0,
      );
    }

    if (photo) {
      tl.fromTo(photo, { scale: 1.06 }, { scale: 1, duration: 1.05, ease: "power2.out" }, 0);
    }

    if (eyebrow) {
      revealFadeUp(tl, eyebrow, 0.12, { y: 12, duration: 0.55 });
    }

    if (lines.length) {
      revealLines(tl, lines, 0.2, { yPercent: 132, duration: 0.72, stagger: 0.1 });
    }

    if (items.length) {
      revealFadeUp(tl, items, 0.38, { y: 15, duration: 0.55, stagger: 0.08 });
    }
  });
}

export const SECTION_MOTION_PRESETS: Record<
  SectionMotionName,
  (root: HTMLElement, mm: gsap.MatchMedia) => void
> = {
  "how-it-works": setupHowItWorks,
  trust: setupTrustStrip,
  lifestyle: setupLifestyleStory,
  pricing: setupPricing,
  "care-team": setupCareTeam,
  "final-cta": setupFinalCta,
  faq: setupFaq,
};
