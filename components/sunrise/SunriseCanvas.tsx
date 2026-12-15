"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SunrisePresetId } from "./sunriseConfig";
import { renderSunriseScene, type PatternCache } from "./sunriseRenderer";
import { buildSceneGeometry, type CachedSceneGeometry } from "./sunriseTerrain";

export type SunriseRenderController = {
  render: (progress: number) => void;
  getProgress: () => number;
};

type SunriseCanvasProps = {
  preset: SunrisePresetId;
  className?: string;
  containerRef?: React.RefObject<HTMLElement | null>;
  active?: boolean;
  initialProgress?: number;
  refreshScrollTriggerOnResize?: boolean;
  onControllerReady?: (controller: SunriseRenderController | null) => void;
};

export function SunriseCanvas({
  preset,
  className,
  containerRef,
  active = true,
  initialProgress = 0,
  refreshScrollTriggerOnResize = false,
  onControllerReady,
}: SunriseCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(initialProgress);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = containerRef?.current ?? canvas?.parentElement ?? null;
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let geometry: CachedSceneGeometry | null = null;
    const patterns: PatternCache = { texturePattern: null, grainPattern: null };
    let rafId: number | null = null;
    let disposed = false;

    const drawCurrent = (nextProgress: number) => {
      progressRef.current = nextProgress;
      if (disposed || !geometry || !active) return;
      renderSunriseScene(ctx, geometry, nextProgress, patterns);
    };

    const resizeAndDraw = () => {
      if (disposed || !active) return;
      const rect = host.getBoundingClientRect();
      if (rect.width < 16 || rect.height < 16) return;

      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pixelW = Math.round(width * dpr);
      const pixelH = Math.round(height * dpr);

      if (canvas.width !== pixelW || canvas.height !== pixelH || !geometry) {
        canvas.width = pixelW;
        canvas.height = pixelH;
        geometry = buildSceneGeometry(
          preset,
          width,
          height,
          dpr,
          geometry?.textureCanvas ?? null,
          geometry?.grainCanvas ?? null,
        );
      }

      renderSunriseScene(ctx, geometry, progressRef.current, patterns);
    };

    const scheduleResize = () => {
      if (!active) return;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        resizeAndDraw();
        if (refreshScrollTriggerOnResize) {
          ScrollTrigger.refresh();
        }
      });
    };

    const ro = new ResizeObserver(scheduleResize);
    ro.observe(host);

    if (active) {
      resizeAndDraw();
    }

    const controller: SunriseRenderController = {
      render: drawCurrent,
      getProgress: () => progressRef.current,
    };
    onControllerReady?.(controller);

    return () => {
      disposed = true;
      onControllerReady?.(null);
      ro.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
      patterns.texturePattern = null;
      patterns.grainPattern = null;
      geometry = null;
    };
  }, [preset, containerRef, refreshScrollTriggerOnResize, active, onControllerReady]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
