import Image from "next/image";
import Link from "next/link";
import { SunriseCanvas } from "./SunriseCanvas";
import styles from "./Footer.module.scss";

type FooterLink = {
  href: string;
  label: string;
};

type FooterColumn = {
  id: string;
  heading: string;
  links: readonly FooterLink[];
};

const footerColumns: readonly FooterColumn[] = [
  {
    id: "programs",
    heading: "Programs",
    links: [
      { href: "#how-it-works", label: "How It Works" },
      { href: "#medications", label: "Medications" },
      { href: "#pricing", label: "Pricing" },
    ],
  },
  {
    id: "company",
    heading: "Company",
    links: [
      { href: "#difference", label: "About Us" },
      { href: "#care-team", label: "Care Team" },
      { href: "#reviews", label: "Reviews" },
    ],
  },
  {
    id: "resources",
    heading: "Resources",
    links: [
      { href: "#nutrition-calculator", label: "Nutrition Calculator" },
      { href: "#trust", label: "Care Standards" },
      { href: "#start", label: "Start Your Journey" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className={styles.footer} data-footer>
      <SunriseCanvas />

      {/* Localized upper forest readability gradient only behind navigation */}
      <div className={styles.upperScrim} aria-hidden="true" />

      <div className={styles.contentShell}>
        <div className={styles.upperGrid}>
          <div className={styles.brandCol}>
            <Link className={styles.logoLink} href="/">
              <Image
                src="/images/main-logo.png"
                alt="Sun Valley Medical Weight Loss"
                width={1774}
                height={887}
                sizes="(max-width: 767px) 150px, 190px"
                className={styles.logo}
              />
            </Link>

            <h2 className={styles.headline}>
              <span className={styles.lineMask}>
                <span className={styles.headlineLine}>Every day is a</span>
              </span>
              <span className={styles.lineMask}>
                <span className={`${styles.headlineLine} ${styles.headlineAccent}`}>
                  new beginning.
                </span>
              </span>
            </h2>
          </div>

          <nav className={styles.navColumns} aria-label="Footer">
            {footerColumns.map((column) => (
              <div key={column.id} className={styles.navCol}>
                <h3 className={styles.navHeading}>
                  <span>{column.heading}</span>
                  <span className={styles.navHeadingRule} aria-hidden="true" />
                </h3>
                <ul className={styles.navList}>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className={styles.navLink}>
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottomArea}>
          <div className={styles.legalDivider} aria-hidden="true" />
          <div className={styles.legalRow}>
            <div className={styles.legalNotes}>
              <p className={styles.legalSummary}>
                <strong className={styles.legalEmphasis}>Sun Valley Medical Weight Loss</strong>{" "}
                Personalized online medical weight management with licensed US healthcare providers.
                Explore treatment options, connect with a provider, and receive care designed around
                your individual health needs.
              </p>
              <p className={styles.disclaimer}>
                <strong className={styles.legalEmphasis}>Medical Disclaimer:</strong> Information on
                this website is for educational purposes only and does not constitute medical advice,
                diagnosis, or treatment. Prescription medications require evaluation by a qualified
                healthcare provider. GLP-1 medications may not be suitable for everyone. Compounded
                medications are not FDA-approved. Individual results vary. For medical emergencies,
                call 911.
              </p>
            </div>
            <p className={styles.copyright}>© 2026 Sun Valley Medical Weight Loss</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
