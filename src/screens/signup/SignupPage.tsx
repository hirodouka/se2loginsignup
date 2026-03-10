import styles from "./Signup.module.css";
import SignupContent from "./SignupContent";
import SignupHeader from "./SignupHeader";

export default function SignupPage() {
  return (
    <main className={styles.page}>
      <SignupHeader />
      <div className={styles.contentWrap}>
        <SignupContent />
      </div>
    </main>
  );
}


