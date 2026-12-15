"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "./faq.data";
import styles from "./Faq.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type FaqAccordionItemProps = {
  item: FaqItem;
  isOpen: boolean;
  onToggle: (id: string) => void;
};

function FaqAccordionItem({ item, isOpen, onToggle }: FaqAccordionItemProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const buttonId = `faq-trigger-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  useEffect(() => {
    const panel = panelRef.current;
    const inner = innerRef.current;
    if (!panel || !inner) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (isOpen) {
        gsap.set(panel, { height: "auto", visibility: "visible" });
        gsap.set(inner, { opacity: 1, y: 0 });
      } else {
        gsap.set(panel, { height: 0, visibility: "hidden" });
        gsap.set(inner, { opacity: 0, y: 5 });
      }
      return;
    }

    gsap.killTweensOf([panel, inner]);

    if (prefersReducedMotion) {
      if (isOpen) {
        gsap.set(panel, { height: "auto", visibility: "visible" });
        gsap.set(inner, { opacity: 1, y: 0 });
      } else {
        gsap.set(panel, { height: 0, visibility: "hidden" });
        gsap.set(inner, { opacity: 0, y: 5 });
      }
      ScrollTrigger.refresh();
      return;
    }

    if (isOpen) {
      gsap.set(panel, { visibility: "visible" });
      gsap.to(panel, {
        height: "auto",
        duration: 0.36,
        ease: "power2.out",
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });
      gsap.fromTo(
        inner,
        { opacity: 0, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          delay: 0.04,
          ease: "power2.out",
        },
      );
    } else {
      gsap.to(inner, {
        opacity: 0,
        y: 5,
        duration: 0.22,
        ease: "power2.in",
      });
      gsap.to(panel, {
        height: 0,
        duration: 0.32,
        delay: 0.04,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(panel, { visibility: "hidden" });
          ScrollTrigger.refresh();
        },
      });
    }

    return () => {
      gsap.killTweensOf([panel, inner]);
    };
  }, [isOpen]);

  return (
    <div
      className={styles.item}
      data-faq-item
      data-open={isOpen ? "true" : "false"}
    >
      <h3 className={styles.questionHeading}>
        <button
          type="button"
          id={buttonId}
          className={styles.trigger}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(item.id)}
        >
          <span className={styles.questionText}>{item.question}</span>
          <span
            className={`${styles.iconWrap} ${isOpen ? styles.iconWrapActive : ""}`}
            aria-hidden="true"
          >
            <Plus
              className={`${styles.icon} ${styles.iconPlus} ${isOpen ? styles.iconHidden : ""}`}
              strokeWidth={1.75}
            />
            <Minus
              className={`${styles.icon} ${styles.iconMinus} ${isOpen ? styles.iconVisible : ""}`}
              strokeWidth={1.75}
            />
          </span>
        </button>
      </h3>

      <div
        ref={panelRef}
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        className={styles.panel}
      >
        <div ref={innerRef} className={styles.panelInner}>
          {item.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={
                index > 0
                  ? `${styles.answerText} ${styles.answerNote}`
                  : styles.answerText
              }
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(() => items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.accordion}>
      {items.map((item) => (
        <FaqAccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
}
