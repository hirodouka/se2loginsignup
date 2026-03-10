import Image from "next/image";
import Link from "next/link";
import styles from "./Signup.module.css";
import pakishipLogo from "@/images/pakiship-logo.png";

type SignupHeaderProps = {
  backHref?: string;
};

export default function SignupHeader({ backHref = "/" }: SignupHeaderProps) {
  return (
    <header className={styles.topbar}>
      <Link href={backHref} className={styles.back} aria-label="Go back">
        <span className={styles.backIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path
              d="M15 5 8 12l7 7"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </Link>
      <Image
        src={pakishipLogo}
        alt="PakiSHIP"
        width={170}
        height={46}
        className={styles.logoImage}
        priority
      />
    </header>
  );
}


