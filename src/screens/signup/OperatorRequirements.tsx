import Link from "next/link";
import SignupHeader from "./SignupHeader";
import styles from "./OperatorRequirements.module.css";
import type { ReactNode } from "react";

function ClipboardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4.5h6M9 9h6M9 13h6M9 17h6" />
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10h16" />
      <path d="M5 10v8a1.8 1.8 0 0 0 1.8 1.8h10.4A1.8 1.8 0 0 0 19 18V10" />
      <path d="M6.5 10 7.8 6h8.4l1.3 4" />
      <path d="M9 14h6v5H9z" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s6-6 6-10a6 6 0 1 0-12 0c0 4 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2" />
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

export default function OperatorRequirements() {
  return (
    <main className={styles.page}>
      <SignupHeader backHref="/signup" />
      <div className={styles.contentWrap}>
        <section className={styles.panel}>
          <div className={styles.headingRow}>
            <span className={styles.headingIcon}>
              <ClipboardIcon />
            </span>
            <h1>Paalala para sa Operator</h1>
          </div>

          <div className={styles.list}>
            <RequirementCard
              icon={<ShopIcon />}
              iconClassName={styles.location}
              title="Physical Location"
              description="Dapat ay mayroong physical space o establishment para sa parcel drop-off at pickup."
            />
            <RequirementCard
              icon={<DocumentIcon />}
              iconClassName={styles.compliance}
              title="Business Compliance"
              description="Siguraduhing updated ang DTI/SEC at Mayor's Permit ng inyong lokasyon."
            />
            <RequirementCard
              icon={<PinIcon />}
              iconClassName={styles.access}
              title="Accessible Area"
              description="Ang lokasyon ay dapat madaling mapuntahan ng mga riders at customers."
            />
          </div>

          <Link href="/signup/operator/application" className={styles.proceed}>
            PROCEED TO SIGN UP
          </Link>
        </section>
      </div>
    </main>
  );
}





