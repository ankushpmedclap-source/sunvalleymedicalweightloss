import {
  HeartPulse,
  Laptop,
  PackageCheck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { SectionMotion } from "@/components/motion/SectionMotion";
import styles from "./TrustStrip.module.scss";

type TrustItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/** Copy is ready for client and medical review before it is treated as final. */
const trustItems: TrustItem[] = [
  {
    icon: ShieldCheck,
    title: "Licensed U.S. Providers",
    description: "Provider-led care",
  },
  {
    icon: Laptop,
    title: "100% Virtual Care",
    description: "From the comfort of your home",
  },
  {
    icon: PackageCheck,
    title: "Home Delivery",
    description: "Medication delivered, if prescribed",
  },
  {
    icon: HeartPulse,
    title: "Ongoing Support",
    description: "Throughout your journey",
  },
];

export function TrustStrip() {
  return (
    <SectionMotion section="trust">
      <section
        id="trust"
        className={styles.section}
        data-trust
        aria-label="Care you can feel confident in"
      >
        <div className={styles.inner}>
          <ul className={styles.list}>
            {trustItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <li key={item.title} className={styles.item} data-trust-item>
                  <div className={styles.iconReveal} data-trust-icon>
                    <div className={styles.iconCircle}>
                      <Icon aria-hidden="true" strokeWidth={1.5} />
                    </div>
                  </div>
                  <h3 className={styles.title} data-trust-copy>
                    {item.title}
                  </h3>
                  <p className={styles.description} data-trust-copy>
                    {item.description}
                  </p>
                  {index < trustItems.length - 1 ? (
                    <span className={styles.rule} data-trust-rule aria-hidden="true" />
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </SectionMotion>
  );
}
