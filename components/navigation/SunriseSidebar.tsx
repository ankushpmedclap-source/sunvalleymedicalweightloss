"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { ensureGsap } from "@/components/motion/reveal";
import {
  SunriseCanvas,
  type SunriseRenderController,
} from "@/components/sunrise/SunriseCanvas";
import { qualificationCta } from "@/config/cta";
import styles from "./SunriseSidebar.module.scss";

ensureGsap();

type NavItem = {
  number: string;
  label: string;
  href: string;
  sectionId: string;
};

const SIDEBAR_NAV_ITEMS: readonly NavItem[] = [
  { number: "01", label: "Home", href: "#top", sectionId: "top" },
  { number: "02", label: "How It Works", href: "#how-it-works", sectionId: "how-it-works" },
  { number: "03", label: "Medications", href: "#medications", sectionId: "medications" },
  { number: "04", label: "Pricing", href: "#pricing", sectionId: "pricing" },
  { number: "05", label: "Care Team", href: "#care-team", sectionId: "care-team" },
  { number: "06", label: "FAQs", href: "#faq", sectionId: "faq" },
] as const;

type LenisLike = {
  stop?: () => void;
  start?: () => void;
  scrollTo?: (target: number | HTMLElement | string, options?: { offset?: number }) => void;
};

function getGlobalLenis(): LenisLike | null {
  if (typeof window === "undefined") return null;
  return (window as unknown as { lenis?: LenisLike }).lenis ?? null;
}

function getHeaderOffset(): number {
  if (typeof window === "undefined") return 0;
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-height").trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
  ].join(",");

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  );
}

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * `placement="inline"` renders the menu trigger in normal flow (e.g. inside
 * SiteHeader) instead of as a fixed floating button. The panel itself is
 * always portaled to <body>.
 */
export function SunriseSidebar({
  placement = "floating",
}: { placement?: "floating" | "inline" } = {}) {
  const portalMounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isCanvasActive, setIsCanvasActive] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");

  const triggerRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const canvasControllerRef = useRef<SunriseRenderController | null>(null);
  const sunriseSceneRef = useRef({ progress: 0 });
  const sunriseTweenRef = useRef<gsap.core.Tween | null>(null);
  const panelTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const scrollLockRef = useRef<{ locked: boolean; prevOverflow: string; prevPaddingRight: string }>({
    locked: false,
    prevOverflow: "",
    prevPaddingRight: "",
  });

  const lockScroll = useCallback(() => {
    if (scrollLockRef.current.locked) return;
    const docEl = document.documentElement;
    const scrollbarWidth = window.innerWidth - docEl.clientWidth;

    scrollLockRef.current = {
      locked: true,
      prevOverflow: docEl.style.overflow,
      prevPaddingRight: docEl.style.paddingRight,
    };

    getGlobalLenis()?.stop?.();
    docEl.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      docEl.style.paddingRight = `${scrollbarWidth}px`;
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (!scrollLockRef.current.locked) return;
    const docEl = document.documentElement;
    docEl.style.overflow = scrollLockRef.current.prevOverflow;
    docEl.style.paddingRight = scrollLockRef.current.prevPaddingRight;
    scrollLockRef.current.locked = false;
    getGlobalLenis()?.start?.();
  }, []);

  const detectActiveSection = useCallback(() => {
    const vh = window.innerHeight || 900;
    let current = "top";
    for (const item of SIDEBAR_NAV_ITEMS) {
      if (item.sectionId === "top") continue;
      const el = document.getElementById(item.sectionId);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh * 0.45 && rect.bottom > 60) {
        current = item.sectionId;
      }
    }
    setActiveSection(current);
  }, []);

  const handleCanvasReady = useCallback((controller: SunriseRenderController | null) => {
    canvasControllerRef.current = controller;
    if (controller) {
      controller.render(sunriseSceneRef.current.progress);
    }
  }, []);

  // Build single reusable sunrise tween independent of ScrollTrigger
  useEffect(() => {
    if (!portalMounted) return;
    const tween = gsap.to(sunriseSceneRef.current, {
      progress: 1,
      duration: 2.5,
      ease: "sine.inOut",
      paused: true,
      onUpdate: () => {
        canvasControllerRef.current?.render(sunriseSceneRef.current.progress);
      },
    });
    sunriseTweenRef.current = tween;

    return () => {
      tween.kill();
      sunriseTweenRef.current = null;
    };
  }, [portalMounted]);

  const closeSidebar = useCallback(
    (options?: { restoreFocus?: boolean; onClosed?: () => void }) => {
      const restoreFocus = options?.restoreFocus ?? true;
      const onClosed = options?.onClosed;
      const panel = panelRef.current;
      const backdrop = backdropRef.current;
      const sunriseTween = sunriseTweenRef.current;

      setIsOpen(false);
      panelTimelineRef.current?.kill();

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!panel || !backdrop || reduce) {
        if (panel) gsap.set(panel, { autoAlpha: 0, xPercent: 100, scale: 1 });
        if (backdrop) gsap.set(backdrop, { autoAlpha: 0 });
        sunriseTween?.pause(0);
        sunriseSceneRef.current.progress = 0;
        setIsCanvasActive(false);
        unlockScroll();
        if (restoreFocus) triggerRef.current?.focus();
        onClosed?.();
        return;
      }

      // Compress sunrise reversal during close (~0.55-0.65s)
      if (sunriseTween) {
        sunriseTween.timeScale(4).reverse();
      }

      const navLabels = panel.querySelectorAll<HTMLElement>("[data-sidebar-nav-label]");
      const footerBlocks = panel.querySelectorAll<HTMLElement>("[data-sidebar-footer-item]");

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(panel, { visibility: "hidden" });
          gsap.set(backdrop, { visibility: "hidden" });
          sunriseTween?.pause(0);
          sunriseSceneRef.current.progress = 0;
          canvasControllerRef.current?.render(0);
          setIsCanvasActive(false);
          unlockScroll();
          if (restoreFocus) {
            triggerRef.current?.focus();
          }
          onClosed?.();
        },
      });

      panelTimelineRef.current = tl;

      tl.to(
        [...navLabels, ...footerBlocks],
        {
          autoAlpha: 0,
          y: 8,
          duration: 0.2,
          stagger: 0.02,
          ease: "power2.in",
        },
        0,
      )
        .to(
          panel,
          {
            xPercent: 104,
            scale: 0.985,
            duration: 0.52,
            ease: "power3.inOut",
          },
          0.08,
        )
        .to(
          backdrop,
          {
            autoAlpha: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          0.14,
        );
    },
    [unlockScroll],
  );

  const openSidebar = useCallback(() => {
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    const sunriseTween = sunriseTweenRef.current;
    if (!panel || !backdrop) return;

    detectActiveSection();
    lockScroll();
    setIsOpen(true);
    setIsCanvasActive(true);

    panelTimelineRef.current?.kill();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerItems = panel.querySelectorAll<HTMLElement>("[data-sidebar-header]");
    const navMasks = panel.querySelectorAll<HTMLElement>("[data-sidebar-nav-label]");
    const navRows = panel.querySelectorAll<HTMLElement>("[data-sidebar-nav-row]");
    const footerItems = panel.querySelectorAll<HTMLElement>("[data-sidebar-footer-item]");

    if (reduce) {
      sunriseTween?.pause(1);
      sunriseSceneRef.current.progress = 1;
      gsap.set(backdrop, { visibility: "visible", autoAlpha: 1 });
      gsap.set(panel, { visibility: "visible", autoAlpha: 1, xPercent: 0, scale: 1 });
      gsap.set([...headerItems, ...navMasks, ...navRows, ...footerItems], {
        autoAlpha: 1,
        y: 0,
        yPercent: 0,
        clearProps: "transform",
      });
      requestAnimationFrame(() => {
        canvasControllerRef.current?.render(1);
        closeButtonRef.current?.focus();
      });
      return;
    }

    // Start dark dawn state before sunrise phase triggers
    if (sunriseTween && sunriseTween.progress() === 0) {
      sunriseSceneRef.current.progress = 0;
      canvasControllerRef.current?.render(0);
    }

    gsap.set(backdrop, { visibility: "visible" });
    gsap.set(panel, { visibility: "visible", autoAlpha: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(navMasks, { clearProps: "transform" });
      },
    });
    panelTimelineRef.current = tl;

    // Phase 1: Backdrop (0 - 0.3s)
    tl.fromTo(
      backdrop,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.3, ease: "power2.out" },
      0,
    )
      // Phase 2: Floating panel slides from right (0 - 0.65s)
      .fromTo(
        panel,
        { xPercent: 104, scale: 0.98 },
        { xPercent: 0, scale: 1, duration: 0.65, ease: "power3.out" },
        0,
      )
      // Phase 3: Header, eyebrow & staggered editorial links (0.2 - 0.9s)
      .fromTo(
        headerItems,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" },
        0.18,
      )
      .fromTo(
        navRows,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" },
        0.22,
      )
      .fromTo(
        navMasks,
        { autoAlpha: 0, yPercent: 105 },
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.56,
          stagger: 0.06,
          ease: "power3.out",
        },
        0.24,
      )
      // Phase 4: Begin signature sunrise after panel is comfortably visible
      .call(
        () => {
          sunriseTween?.timeScale(1).play();
        },
        [],
        0.5,
      )
      // Reveal lower headline & CTA harmoniously over the sunrise
      .fromTo(
        footerItems,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.09, ease: "power2.out" },
        0.52,
      );

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
  }, [detectActiveSection, lockScroll]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      closeSidebar({
        restoreFocus: false,
        onClosed: () => {
          if (sectionId === "top") {
            const lenis = getGlobalLenis();
            if (lenis?.scrollTo) {
              lenis.scrollTo(0);
            } else {
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            }
            return;
          }

          const target = document.getElementById(sectionId);
          if (!target) return;

          const offset = getHeaderOffset();
          const lenis = getGlobalLenis();
          if (lenis?.scrollTo) {
            lenis.scrollTo(target, { offset: -offset });
          } else {
            const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
            window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
          }
        },
      });
    },
    [closeSidebar],
  );

  // Escape key & focus trap while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSidebar({ restoreFocus: true });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeSidebar]);

  // Ensure scroll lock and timelines always clean up on unmount
  useEffect(() => {
    return () => {
      panelTimelineRef.current?.kill();
      sunriseTweenRef.current?.kill();
      unlockScroll();
    };
  }, [unlockScroll]);

  const handlePanelKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusables = getFocusableElements(panelRef.current);
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const ctaContent = useMemo(
    () => (
      <>
        {qualificationCta.label}
        <ArrowRight aria-hidden="true" strokeWidth={1.75} />
      </>
    ),
    [],
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={[
          styles.trigger,
          placement === "inline" ? styles.triggerInline : "",
          isOpen ? styles.triggerHidden : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="sunrise-navigation-sidebar"
        onClick={openSidebar}
      >
        <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>

      {portalMounted
        ? createPortal(
            <div className={styles.portalRoot}>
              <div
                ref={backdropRef}
                className={styles.backdrop}
                aria-hidden="true"
                onClick={() => closeSidebar({ restoreFocus: true })}
              />

              <aside
                ref={panelRef}
                id="sunrise-navigation-sidebar"
                role="dialog"
                aria-modal="true"
                aria-labelledby="sunrise-sidebar-title"
                aria-hidden={!isOpen}
                className={styles.panel}
                onKeyDown={handlePanelKeyDown}
              >
                <SunriseCanvas
                  preset="sidebar"
                  className={styles.canvas}
                  containerRef={panelRef}
                  active={isCanvasActive}
                  onControllerReady={handleCanvasReady}
                />

                <div className={styles.topScrim} aria-hidden="true" />
                <div className={styles.bottomScrim} aria-hidden="true" />

                <div className={styles.scrollBody}>
                  <header className={styles.header}>
                    <a
                      href="#top"
                      className={styles.logoLink}
                      data-sidebar-header
                      onClick={(event) => {
                        event.preventDefault();
                        navigateToSection("top");
                      }}
                    >
                      <Image
                        src="/images/main-logo.png"
                        alt="Sun Valley Medical Weight Loss"
                        width={1774}
                        height={887}
                        sizes="150px"
                        className={styles.logo}
                      />
                    </a>

                    <button
                      ref={closeButtonRef}
                      type="button"
                      className={styles.closeButton}
                      aria-label="Close navigation menu"
                      data-sidebar-header
                      onClick={() => closeSidebar({ restoreFocus: true })}
                    >
                      <X size={18} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </header>

                  <p id="sunrise-sidebar-title" className={styles.eyebrow} data-sidebar-header>
                    EXPLORE SUN VALLEY
                  </p>

                  <nav className={styles.nav} aria-label="Primary navigation">
                    <ul className={styles.navList}>
                      {SIDEBAR_NAV_ITEMS.map((item) => {
                        const active = activeSection === item.sectionId;

                        return (
                          <li key={item.sectionId} className={styles.navRow} data-sidebar-nav-row>
                            <a
                              href={item.href}
                              className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                              aria-current={active ? "location" : undefined}
                              onClick={(event) => {
                                event.preventDefault();
                                navigateToSection(item.sectionId);
                              }}
                            >
                              <span className={styles.navMask}>
                                <span className={styles.navInner} data-sidebar-nav-label>
                                  <span className={styles.navMeta}>
                                    <span className={styles.navNumber}>{item.number}</span>
                                    <span className={styles.navLabelWrap}>
                                      <span className={styles.navLabel}>{item.label}</span>
                                    </span>
                                  </span>
                                  <ArrowUpRight
                                    className={styles.navArrow}
                                    size={19}
                                    strokeWidth={1.6}
                                    aria-hidden="true"
                                  />
                                </span>
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  <div className={styles.lowerZone}>
                    <p className={styles.landscapeHeadline} data-sidebar-footer-item>
                      <span>Your new</span>
                      <span className={styles.landscapeHeadlineAccent}>beginning.</span>
                    </p>

                    <div className={styles.ctaWrap} data-sidebar-footer-item>
                      {qualificationCta.href ? (
                        <a
                          className={`${styles.cta} btn-primary`}
                          href={qualificationCta.href}
                          onClick={() => closeSidebar({ restoreFocus: false })}
                        >
                          {ctaContent}
                        </a>
                      ) : (
                        <button
                          type="button"
                          className={`${styles.cta} btn-primary`}
                          data-cta-status="pending"
                          onClick={() => navigateToSection("start")}
                        >
                          {ctaContent}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </aside>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
