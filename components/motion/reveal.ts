"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    registered = true;
  }
}

export function createRevealTimeline(
  trigger: gsap.DOMTarget,
  start = "top 80%",
  onComplete?: () => void,
) {
  return gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: {
      trigger,
      start,
      toggleActions: "play none none none",
    },
    onComplete,
  });
}

export function revealLines(
  tl: gsap.core.Timeline,
  targets: gsap.TweenTarget,
  position: gsap.Position = 0,
  options?: {
    yPercent?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
  },
) {
  return tl.fromTo(
    targets,
    { yPercent: options?.yPercent ?? 132 },
    {
      yPercent: 0,
      duration: options?.duration ?? 0.72,
      stagger: options?.stagger ?? 0.1,
      ease: options?.ease ?? "power3.out",
      clearProps: "transform",
    },
    position,
  );
}

export function revealFadeUp(
  tl: gsap.core.Timeline,
  targets: gsap.TweenTarget,
  position: gsap.Position = 0,
  options?: {
    y?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
  },
) {
  return tl.fromTo(
    targets,
    { autoAlpha: 0, y: options?.y ?? 16 },
    {
      autoAlpha: 1,
      y: 0,
      duration: options?.duration ?? 0.6,
      stagger: options?.stagger ?? 0.08,
      ease: options?.ease ?? "power2.out",
      clearProps: "transform",
    },
    position,
  );
}

export function revealScaleRule(
  tl: gsap.core.Timeline,
  targets: gsap.TweenTarget,
  axis: "x" | "y" = "x",
  position: gsap.Position = 0,
  options?: {
    duration?: number;
    stagger?: number;
    origin?: string;
  },
) {
  const prop = axis === "x" ? "scaleX" : "scaleY";
  return tl.fromTo(
    targets,
    { [prop]: 0 },
    {
      [prop]: 1,
      duration: options?.duration ?? 0.55,
      stagger: options?.stagger ?? 0.1,
      ease: "power2.out",
      transformOrigin: options?.origin ?? (axis === "x" ? "left center" : "top center"),
      clearProps: "transform",
    },
    position,
  );
}

/**
 * Slides a 2- or 3-card row horizontally from left and right.
 * For 3 cards: card 0 enters from left, card 1 rises cleanly in center, card 2 enters from right.
 */
export function revealSideCards(
  tl: gsap.core.Timeline,
  cards: readonly HTMLElement[] | NodeListOf<HTMLElement>,
  position: gsap.Position = 0,
  options?: {
    xOffset?: number;
    centerY?: number;
    duration?: number;
    stagger?: number;
  },
) {
  const list = Array.from(cards);
  if (list.length === 0) return tl;

  const xOffset = options?.xOffset ?? 64;
  const centerY = options?.centerY ?? 26;
  const duration = options?.duration ?? 0.78;
  const stagger = options?.stagger ?? 0.09;

  list.forEach((card, index) => {
    let fromX = 0;
    let fromY = 12;

    if (list.length === 2) {
      fromX = index === 0 ? -xOffset : xOffset;
    } else if (list.length >= 3) {
      if (index === 0) {
        fromX = -xOffset;
      } else if (index === list.length - 1) {
        fromX = xOffset;
      } else {
        fromX = 0;
        fromY = centerY;
      }
    }

    tl.fromTo(
      card,
      { autoAlpha: 0, x: fromX, y: fromY },
      {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration,
        ease: "power3.out",
        clearProps: "transform",
      },
      typeof position === "number" ? position + index * stagger : position,
    );
  });

  return tl;
}

export function bindSectionRefresh(scope: HTMLElement | null) {
  if (!scope) return;
  const refresh = () => ScrollTrigger.refresh();
  void document.fonts?.ready.then(refresh);
  scope.querySelectorAll("img").forEach((img) => {
    if (!img.complete) {
      img.addEventListener("load", refresh, { once: true });
    }
  });
}
