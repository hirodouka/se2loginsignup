"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import logo from "@/images/pakiship-logo.png";

type EyeIconProps = {
  visible: boolean;
};

function EyeIcon({ visible }: EyeIconProps) {
  return visible ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0d9488"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0d9488"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.81a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2dd4bf"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2dd4bf"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2dd4bf"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#2dd4bf" stroke="#2dd4bf" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

const roles = [
  {
    label: "Parcel Sender",
    subtitle: "Welcome back! Login via email or phone.",
    fieldLabel: "EMAIL OR MOBILE NUMBER"
  },
  {
    label: "Driver",
    subtitle: "Access your driver dashboard.",
    fieldLabel: "MOBILE NUMBER"
  },
  {
    label: "Operator",
    subtitle: "Access your operator dashboard.",
    fieldLabel: "MOBILE NUMBER"
  }
] as const;

export default function LoginPage() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const currentRole = roles[roleIndex] ?? roles[0];
  const role =
    roleIndex === 1 ? "DRIVER" : roleIndex === 2 ? "OPERATOR" : "CUSTOMER";

  async function handleLogin() {
    setErrorMessage("");
    if (!mobile || !password) {
      setErrorMessage("Please enter your mobile number and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const tokenResponse = await fetch(
        "/auth/v1/token?grant_type=password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: mobile,
            password,
            role
          })
        }
      );

      const tokenPayload = await tokenResponse.json().catch(() => null);
      if (!tokenResponse.ok) {
        setErrorMessage(
          tokenPayload?.error === "Invalid login credentials"
            ? "Invalid login credentials"
            : tokenPayload?.message ?? "Unable to login. Please try again."
        );
        return;
      }

      const accessToken = tokenPayload?.access_token as string | undefined;
      if (!accessToken) {
        setErrorMessage("Login failed. Missing access token.");
        return;
      }

      if (keepLoggedIn) {
        localStorage.setItem("pakiship_access_token", accessToken);
      }

      const profileResponse = await fetch("/auth/profile", {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      });
      const profilePayload = await profileResponse.json().catch(() => null);

      if (profileResponse.status === 404) {
        router.push("/complete-profile");
        return;
      }

      if (!profileResponse.ok) {
        setErrorMessage(profilePayload?.error ?? "Profile check failed.");
        return;
      }

      const redirectTo = profilePayload?.redirect_to as string | undefined;
      switch (redirectTo) {
        case "WAITING_VERIFICATION":
          router.push("/waiting-verification");
          break;
        case "CUSTOMER_DASHBOARD":
          router.push("/dashboard/customer");
          break;
        case "OPERATOR_DASHBOARD":
          router.push("/dashboard/operator");
          break;
        case "DRIVER_DASHBOARD":
          router.push("/dashboard/driver");
          break;
        default:
          router.push("/dashboard/default");
          break;
      }
    } catch (error) {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="login-wrapper">
      <nav className="topnav">
        <Link href="/" className="back-btn" aria-label="Go back to home">
          <ChevronLeft />
        </Link>
        <Image src={logo} alt="PakiSHIP Logo" className="nav-logo" priority />
      </nav>

      <div className="login-page">
        <div className="login-left">
          <div className="badge">
            <StarIcon />
            <span>PHILIPPINES&apos; #1 SMART LOGISTICS PLATFORM</span>
          </div>

          <h1 className="headline">
            Hatid Agad,
            <br />
            <span className="headline-teal">Walang Abala.</span>
          </h1>

          <p className="subtitle" style={{ color: "#0a7a70", fontWeight: 600 }}>
            Login to continue managing your deliveries.
          </p>

          <div className="feature-cards">
            <div className="feature-card">
              <div className="feature-icon">
                <BoltIcon />
              </div>
              <div className="feature-text">
                <span className="feature-title">Fast Delivery</span>
                <span className="feature-desc">Get parcels delivered in 30 mins</span>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <MapPinIcon />
              </div>
              <div className="feature-text">
                <span className="feature-title">Real-time Tracking</span>
                <span className="feature-desc">Track your parcels live</span>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <ShieldIcon />
              </div>
              <div className="feature-text">
                <span className="feature-title">Secure &amp; Insured</span>
                <span className="feature-desc">Your items are protected</span>
              </div>
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-card">
            <h2 className="card-title">Log In</h2>
            <p className="card-subtitle">{currentRole.subtitle}</p>

            <form className="login-form" autoComplete="off">
              <div className="role-tabs">
              {roles.map((role, index) => (
                <button
                  key={role.label}
                  className={`role-tab${roleIndex === index ? " role-tab--active" : ""}`}
                  onClick={() => setRoleIndex(index)}
                  type="button"
                >
                  {role.label}
                </button>
              ))}
            </div>

            <div className="field-group">
              <div className="field-label-row">
                <label className="field-label">{currentRole.fieldLabel}</label>
                <span className="field-count">{mobile.length}/10</span>
              </div>
              <div className="mobile-input-wrap">
                <div className="prefix">+63</div>
                <div className="mobile-input-box">
                  <span className="phone-icon">
                    <PhoneIcon />
                  </span>
                  <input
                    className="mobile-input"
                    type="tel"
                    placeholder="912 345 6789"
                    maxLength={10}
                    value={mobile}
                    name="mobile_no_autofill"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    inputMode="numeric"
                    onChange={(event) => setMobile(event.target.value.replace(/\D/g, ""))}
                  />
                </div>
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">PASSWORD</label>
              <div className="password-input-wrap">
                <span className="pw-lock">
                  <LockIcon />
                </span>
                <input
                  className="password-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="********"
                  value={password}
                  name="password_no_autofill"
                  autoComplete="new-password"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  onMouseDown={(event) => event.preventDefault()}
                  tabIndex={-1}
                  type="button"
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>
            </div>

            <div className="remember-row">
              <label className="remember-label">
                <input
                  type="checkbox"
                  className="remember-checkbox"
                  checked={keepLoggedIn}
                  onChange={(event) => setKeepLoggedIn(event.target.checked)}
                />
                <span>Keep me logged in</span>
              </label>
              <Link href="/login" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            <button
              className="submit-btn"
              type="button"
              onClick={handleLogin}
              disabled={isSubmitting}
            >
              {isSubmitting ? "SIGNING IN..." : "CONTINUE TO DASHBOARD"}
            </button>
            {errorMessage ? (
              <p className="form-error" role="alert">
                {errorMessage}
              </p>
            ) : null}

            <p className="signup-text">
              New to PakiSHIP? <Link href="/signup" className="signup-link">Create Account</Link>
            </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

