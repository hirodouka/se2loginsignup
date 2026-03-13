"use client";

import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import SignupHeader from "./SignupHeader";
import styles from "./DriverApplication.module.css";

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20c0-3.4 2.8-6 7-6s7 2.6 7 6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 16V6" />
      <path d="m8.5 9.5 3.5-3.5 3.5 3.5" />
      <path d="M4 15.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3.5" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 8.5h2.8l1.3-2h6.8l1.3 2h2.8a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V10.5a2 2 0 0 1 2-2Z" />
      <circle cx="12" cy="14" r="2.8" />
    </svg>
  );
}

type FieldProps = {
  label: string;
  icon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
};

function Field({ label, icon, rightIcon, children }: FieldProps) {
  return (
    <label className={styles.fieldBlock}>
      <span className={styles.label}>{label}</span>
      <span className={styles.inputShell}>
        {icon ? <span className={styles.leadingIcon}>{icon}</span> : null}
        {children}
        {rightIcon ? <span className={styles.trailingIcon}>{rightIcon}</span> : null}
      </span>
    </label>
  );
}

function formatPhone(digits: string) {
  const part1 = digits.slice(0, 3);
  const part2 = digits.slice(3, 6);
  const part3 = digits.slice(6, 10);
  return [part1, part2, part3].filter(Boolean).join(" ");
}

export default function DriverApplication() {
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [email, setEmail] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [driverLicenseFile, setDriverLicenseFile] = useState<File | null>(null);
  const [vehicleFile, setVehicleFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneIsValid = phoneDigits.length === 10;
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(email.trim());
  const passwordIsValid = /^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
  const passwordsMatch = password === confirmPassword && confirmPassword.length > 0;
  const isFormComplete =
    fullName.trim().length > 0 &&
    birthDate.length > 0 &&
    phoneIsValid &&
    emailIsValid &&
    passwordIsValid &&
    passwordsMatch;

  function handlePersonalInfoSubmit(event: FormEvent<HTMLFormElement>) {
    if (!isFormComplete) {
      event.preventDefault();
      alert("Please complete all fields correctly.");
      return;
    }

    event.preventDefault();
    setCurrentStep(2);
  }

  const verificationReady =
    Boolean(driverLicenseFile) &&
    Boolean(vehicleFile) &&
    Boolean(selfieFile) &&
    acceptedTerms;

  function handleVerificationSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!verificationReady) {
      alert("Please upload all required files and accept the terms.");
      return;
    }
    if (!isFormComplete) {
      alert("Please complete all fields correctly.");
      return;
    }

    void (async () => {
      setIsSubmitting(true);
      try {
        const response = await fetch("/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            role: "DRIVER",
            full_name: fullName,
            birth_date: birthDate,
            email,
            phone: phoneDigits,
            password
          })
        });

        const payload = await response.json().catch(() => null);
        if (!response.ok) {
          setErrorMessage(payload?.message ?? "Signup failed. Please try again.");
          return;
        }

        setSuccessMessage("Application submitted! Please check your email to verify.");
      } catch (error) {
        setErrorMessage("Something went wrong. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    })();
  }

  return (
    <main className={styles.page}>
      <SignupHeader backHref="/signup/driver" />
      <div className={styles.contentWrap}>
        <section className={styles.panel}>
          <div className={styles.steps}>
            <div className={`${styles.step} ${currentStep === 1 ? styles.stepActive : ""}`}>
              1. PERSONAL INFO
            </div>
            <div className={`${styles.step} ${currentStep === 2 ? styles.stepActive : ""}`}>
              2. VERIFICATION
            </div>
          </div>

          <div className={styles.body}>
            {currentStep === 1 ? (
              <>
                <p className={styles.kicker}>DRIVER APPLICATION FORM</p>
                <h1>Personal Details</h1>
                <p className={styles.subtitle}>
                  Please provide your legal information for account security.
                </p>

                <form className={styles.formGrid} onSubmit={handlePersonalInfoSubmit}>
                  <Field label="FULL NAME" icon={<PersonIcon />}>
                    <input
                      type="text"
                      placeholder="Juan Dela Cruz"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      required
                    />
                  </Field>

                  <Field label="DATE OF BIRTH" icon={<CalendarIcon />}>
                    <input
                      type="date"
                      min="1950-01-01"
                      max="2008-12-31"
                      value={birthDate}
                      onChange={(event) => setBirthDate(event.target.value)}
                      required
                    />
                  </Field>

                  <label className={styles.fieldBlock}>
                    <span className={styles.label}>PHONE NUMBER</span>
                    <span className={styles.phoneGroup}>
                      <span className={styles.countryCode}>+63</span>
                      <span className={styles.inputShell}>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="912 345 6789"
                          value={formatPhone(phoneDigits)}
                          onChange={(event) => {
                            const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, 10);
                            setPhoneDigits(digitsOnly);
                          }}
                          maxLength={12}
                          pattern="\d{3}\s\d{3}\s\d{4}"
                          title="Use 10 digits in this format: 912 345 6789"
                          required
                        />
                      </span>
                    </span>
                  </label>

                  <Field label="EMAIL ADDRESS" icon={<MailIcon />}>
                    <input
                      type="email"
                      placeholder="juandelacruz@email.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                      title="Email must be in a valid format: name@domain.tld"
                      required
                    />
                  </Field>

                  <Field
                    label="PASSWORD"
                    icon={<LockIcon />}
                    rightIcon={
                      <button
                        type="button"
                        className={styles.iconButton}
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        <EyeIcon />
                      </button>
                    }
                  >
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="8+ chars, number, special char"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      pattern="^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$"
                      title="At least 8 characters, with at least one number and one special character."
                      required
                    />
                  </Field>

                  <Field
                    label="CONFIRM PASSWORD"
                    icon={<LockIcon />}
                    rightIcon={
                      <button
                        type="button"
                        className={styles.iconButton}
                        onClick={() => setShowConfirmPassword((value) => !value)}
                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      >
                        <EyeIcon />
                      </button>
                    }
                  >
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Repeat password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      pattern="^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$"
                      title="At least 8 characters, with at least one number and one special character."
                      required
                    />
                  </Field>

                  <button
                    type="submit"
                    className={`${styles.submit} ${isFormComplete ? styles.submitReady : ""}`}
                  >
                    PROCEED TO DOCUMENTS
                  </button>
                </form>
              </>
            ) : (
              <form className={styles.verifyForm} onSubmit={handleVerificationSubmit}>
                <section className={styles.verifyCard}>
                  <div className={styles.verifyHeaderRow}>
                    <h2>Verification Requirements</h2>
                    <span>DRIVER APPLICATION FORM</span>
                  </div>
                  <p className={styles.verifyFormats}>Accepted formats: JPEG or PDF (Max 5MB).</p>
                  <ul>
                    <li>Valid driver&apos;s license</li>
                    <li>Vehicle registration (OR/CR)</li>
                    <li>Selfie holding your Valid ID</li>
                  </ul>
                </section>

                <label className={styles.uploadLabel}>DRIVER&apos;S LICENSE</label>
                <label className={styles.uploadBox}>
                  <input
                    className={styles.hiddenFile}
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(event) =>
                      setDriverLicenseFile(event.target.files?.[0] ?? null)
                    }
                  />
                  <div className={styles.uploadInner}>
                    <span className={styles.uploadIcon}>
                      <UploadIcon />
                    </span>
                    <strong>
                      {driverLicenseFile
                        ? driverLicenseFile.name
                        : "Upload Driver&apos;s License"}
                    </strong>
                    <p>Front and back view</p>
                  </div>
                </label>

                <label className={styles.uploadLabel}>VEHICLE OR/CR</label>
                <label className={styles.uploadBox}>
                  <input
                    className={styles.hiddenFile}
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(event) => setVehicleFile(event.target.files?.[0] ?? null)}
                  />
                  <div className={styles.uploadInner}>
                    <span className={styles.uploadIcon}>
                      <UploadIcon />
                    </span>
                    <strong>{vehicleFile ? vehicleFile.name : "Upload Vehicle OR/CR"}</strong>
                    <p>Current year registration</p>
                  </div>
                </label>

                <label className={styles.uploadLabel}>SELFIE WITH VALID ID</label>
                <label className={styles.uploadBox}>
                  <input
                    className={styles.hiddenFile}
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(event) => setSelfieFile(event.target.files?.[0] ?? null)}
                  />
                  <div className={styles.uploadInner}>
                    <span className={`${styles.uploadIcon} ${styles.uploadIconAlt}`}>
                      <CameraIcon />
                    </span>
                    <strong>{selfieFile ? selfieFile.name : "Upload Selfie with Valid ID"}</strong>
                    <p>Face and ID must be clear</p>
                  </div>
                </label>

                <label className={styles.termsBox}>
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(event) => setAcceptedTerms(event.target.checked)}
                  />
                  <span>
                    I accept the <a href="#">Terms and Conditions</a> and{" "}
                    <a href="#">Privacy Policy</a>.
                  </span>
                </label>

                <button
                  type="submit"
                  className={`${styles.submit} ${verificationReady ? styles.submitReady : ""}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT APPLICATION"}
                </button>
                {errorMessage ? <p className={styles.formError}>{errorMessage}</p> : null}
                {successMessage ? <p className={styles.formSuccess}>{successMessage}</p> : null}
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}





