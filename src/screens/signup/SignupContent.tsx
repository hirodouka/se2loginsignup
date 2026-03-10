import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Signup.module.css";
import { CustomerIcon, DriverIcon, OperatorIcon } from "./SignupIcons";

type RoleCardProps = {
  icon: ReactNode;
  title: string;
  subtitle: string;
};

function RoleCard({ icon, title, subtitle }: RoleCardProps) {
  return (
    <button type="button" className={styles.card}>
      <span className={styles.iconWrap}>{icon}</span>
      <h3>{title}</h3>
      <p>{subtitle}</p>
    </button>
  );
}

export default function SignupContent() {
  return (
    <section className={styles.panel}>
      <h1>Create Account</h1>
      <p className={styles.subtitle}>
        Choose how you want to join the PakiSHIP community.
      </p>

      <div className={styles.grid}>
        <Link href="/signup/customer" className={styles.cardLink}>
          <RoleCard
            icon={<CustomerIcon />}
            title="Customer"
            subtitle="Send and track parcels"
          />
        </Link>
        <Link href="/signup/driver" className={styles.cardLink}>
          <RoleCard
            icon={<DriverIcon />}
            title="Driver"
            subtitle="Deliver and earn money"
          />
        </Link>
        <Link href="/signup/operator" className={styles.cardLink}>
          <RoleCard
            icon={<OperatorIcon />}
            title="Operator"
            subtitle="Manage drop-off points"
          />
        </Link>
      </div>

      <p className={styles.loginPrompt}>
        Already have an account?{" "}
        <Link href="/login" className={styles.loginLink}>
          Log In
        </Link>
      </p>
    </section>
  );
}



