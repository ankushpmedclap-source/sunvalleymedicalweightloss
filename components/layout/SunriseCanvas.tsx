"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ensureGsap } from "@/components/motion/reveal";
import {
  SunriseCanvas as SharedSunriseCanvas,
  type SunriseRenderController,
} from "@/components/sunrise/SunriseCanvas";
import styles from "./Footer.module.scss";

ensureGsap();

type FooterSunriseCanvasProps = {
  footerRef?: React.RefObject<HTMLElement | null>;
};

export function SunriseCanvas({ footerRef }: FooterSunriseCanvasProps) {
  const controllerRef = useRef<SunriseRenderController | null>(null);
  const sceneRef = useRef({ progress: 0 });

  const handleReady = useCallback((controller: SunriseRenderController | null) => {
    controllerRef.current = controller;
    if (controller) {
      controller.render(sceneRef.current.progress);
    }
  }, []);

  useEffect(() => {
    const footer = footerRef?.current ?? document.querySelector<HTMLElement>("[data-footer]");
    if (!footer) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        animate: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const reduce = Boolean(context.conditions?.reduce);
        if (reduce) {
          sceneRef.current.progress = 1;
          controllerRef.current?.render(1);
          return;
        }

        sceneRef.current.progress = 0;
        controllerRef.current?.render(0);

        const sunriseTimeline = gsap.timeline({
          paused: true,
          onUpdate: () => {
            controllerRef.current?.render(sceneRef.current.progress);
          },
        });

        sunriseTimeline.to(sceneRef.current, {
          progress: 1,
          duration: 3.0,
          ease: "sine.inOut",
        });

        let hasEnteredEnd = false;

        const checkEndOfHomepage = () => {
          const vh = window.innerHeight || 0;
          const rect = footer.getBoundingClientRect();
          const reachedEnd = rect.height > 0 && rect.top < vh && rect.bottom <= vh + 96;
          const leftEnd = rect.bottom > vh + 170;

          if (reachedEnd && !hasEnteredEnd) {
            hasEnteredEnd = true;
            sunriseTimeline.play();
          } else if (leftEnd && hasEnteredEnd) {
            hasEnteredEnd = false;
            sunriseTimeline.reverse();
          }
        };

        window.addEventListener("scroll", checkEndOfHomepage, { passive: true });
        window.addEventListener("resize", checkEndOfHomepage, { passive: true });
        ScrollTrigger.addEventListener("refresh", checkEndOfHomepage);

        const initRaf = requestAnimationFrame(checkEndOfHomepage);

        return () => {
          cancelAnimationFrame(initRaf);
          window.removeEventListener("scroll", checkEndOfHomepage);
          window.removeEventListener("resize", checkEndOfHomepage);
          ScrollTrigger.removeEventListener("refresh", checkEndOfHomepage);
          sunriseTimeline.kill();
        };
      },
    );

    const refresh = () => ScrollTrigger.refresh();
    void document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [footerRef]);

  return (
    <SharedSunriseCanvas
      preset="footer"
      className={styles.sunriseCanvas}
      containerRef={footerRef}
      refreshScrollTriggerOnResize
      onControllerReady={handleReady}
    />
  );
}
