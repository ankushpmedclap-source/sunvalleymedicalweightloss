"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { bindSectionRefresh, ensureGsap } from "./reveal";
import { SECTION_MOTION_PRESETS, type SectionMotionName } from "./sectionPresets";

ensureGsap();

type SectionMotionProps = {
  section: SectionMotionName;
  children: ReactNode;
};

export function SectionMotion({ section, children }: SectionMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      SECTION_MOTION_PRESETS[section](root, mm);

      bindSectionRefresh(root);
      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [section] },
  );

  return (
    <div ref={rootRef} style={{ display: "contents" }}>
      {children}
    </div>
  );
}
