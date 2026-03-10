import Link from "next/link";
import SignupHeader from "./SignupHeader";
import styles from "./DriverRequirements.module.css";
import type { ReactNode } from "react";

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 10v5" />
      <circle cx="12" cy="7.4" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function HeartPulseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-7-4.5-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.5-7 10-7 10Z" />
      <path d="M7.4 12h2.3l1.1-2.1L12.6 14l1-2h3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <circle cx="12" cy="17.3" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.5 13.8 9l5.6 1.8-5.6 1.8-1.8 5.6-1.8-5.6L4.6 10.8 10.2 9 12 3.5Z" />
      <path d="m18.5 4.5.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6.6-1.8Z" />
    </svg>
  );
}

type RequirementCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  iconClassName: string;
};

function RequirementCard({
  icon,
  title,
  description,
  iconClassName
}: RequirementCardProps) {
  return (
    <article className={styles.requirementCard}>
      <span className={`${styles.requirementIcon} ${iconClassName}`}>{icon}</span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default function DriverRequirements() {
  return (
    <main className={styles.page}>
      <SignupHeader backHref="/signup" />
      <div className={styles.contentWrap}>
        <section className={styles.panel}>
          <div className={styles.headingRow}>
            <span className={styles.headingIcon}>
              <InfoIcon />
            </span>
            <h1>Paalala para sa Rider</h1>
          </div>

          <div className={styles.list}>
            <RequirementCard
              icon={<HeartPulseIcon />}
              iconClassName={styles.health}
              title="Para sa Edad 51-65"
              description='Siguraduhing may Medical Certificate na "Fit to Drive Motorcycle."'
            />
            <RequirementCard
              icon={<PhoneIcon />}
              iconClassName={styles.phone}
              title="Phone Requirements"
              description="Android (V10 pataas) o Huawei devices lamang ang compatible."
            />
            <RequirementCard
              icon={<SparkleIcon />}
              iconClassName={styles.spark}
              title="Handa na ba?"
              description="Ihanda ang inyong mga kagamitan at simulan na ang pagbiyahe!"
            />
          </div>

          <Link href="/signup/driver/application" className={styles.proceed}>
            PROCEED TO SIGN UP
          </Link>
        </section>
      </div>
    </main>
  );
}





