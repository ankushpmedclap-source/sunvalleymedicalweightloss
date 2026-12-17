"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SunriseSidebar } from "@/components/navigation/SunriseSidebar";
import styles from "./SiteHeader.module.scss";

/**
 * Floating, rounded, transparent header with the logo and menu trigger.
 * It gains a frosted fill once the page scrolls so the logo stays legible
 * over darker sections.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logoLink} aria-label="Sun Valley Medical Weight Loss home">
          <Image
            src="/images/main-logo.png"
            alt="Sun Valley Medical Weight Loss"
            width={1774}
            height={887}
            preload
            sizes="160px"
            className={styles.logo}
          />
        </Link>
        <SunriseSidebar placement="inline" />
      </div>
    </header>
  );
}
