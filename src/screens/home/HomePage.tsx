import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  Package,
  Zap,
  Briefcase,
  CheckCircle,
  Smartphone,
  Search,
  CheckCircle2
} from "lucide-react";
import headerLogo from "@/images/header_logo.png";
import heroImage1 from "@/images/hero_image1.png";
import journey1 from "@/images/journey1.png";
import journey2 from "@/images/journey2.png";
import journey3 from "@/images/journey3.png";
import journey4 from "@/images/journey4.png";
import why1 from "@/images/why1.png";
import why2 from "@/images/why2.png";
import why3 from "@/images/why3.png";
import why4 from "@/images/why4.png";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"]
});

export default function HomePage() {
  return (
    <main className={jakarta.className}>
      <header className="ps-header">
        <div className="ps-header-inner">
          <div className="ps-logo">
            <Image
              src={headerLogo}
              alt="PakiShip Logo"
              className="ps-logo-image"
              priority
            />
          </div>

          <div className="ps-header-actions">
            <Link href="/login" className="ps-login">
              Log In
            </Link>
            <Link href="/signup" className="ps-signup">
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <section className="ps-hero">
        <div className="ps-hero-inner">
          <div className="ps-hero-left">
            <div className="ps-pill">PHILIPPINES&apos; #1 SMART LOGISTICS PLATFORM</div>

            <h1 className="ps-title">
              <span className="dark">Hatid Agad,</span>
              <br />
              <span className="green">Walang Abala.</span>
            </h1>

            <h2 className="ps-subtitle">Your Smart Shipping Starts Here!</h2>

            <p className="ps-desc">
              Experience the future of logistics in the Philippines. Fast, reliable, and
              affordable delivery services powered by technology.
            </p>

            <div className="ps-buttons">
              <Link href="/signup" className="btn-primary">
                BOOK A DELIVERY
              </Link>
              <Link href="/login" className="btn-secondary">
                START SHIPPING NOW
              </Link>
            </div>
          </div>

          <div className="ps-hero-right">
            <div className="hero-image">
              <Image src={heroImage1} alt="PakiShip Hero" className="ps-hero-image" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="ps-journey">
        <div className="ps-journey-inner">
          <div className="ps-journey-head">
            <h2 className="ps-journey-title">Our Journey</h2>
            <p className="ps-journey-subtitle">Connecting the Philippines, one delivery at a time</p>
          </div>

          <div className="ps-journey-grid">
            <div className="ps-journey-card">
              <div className="ps-journey-imageWrap">
                <div className="ps-journey-ring">
                  <Image src={journey1} alt="Deliveries completed" className="ps-journey-image" />
                </div>
                <div className="ps-journey-badge" />
              </div>

              <h3 className="ps-journey-number">10K+</h3>
              <p className="ps-journey-label">DELIVERIES COMPLETED</p>
              <div className="ps-journey-line" />
            </div>

            <div className="ps-journey-card">
              <div className="ps-journey-imageWrap">
                <div className="ps-journey-ring">
                  <Image src={journey2} alt="Active drivers" className="ps-journey-image" />
                </div>
                <div className="ps-journey-badge" />
              </div>

              <h3 className="ps-journey-number">150+</h3>
              <p className="ps-journey-label">ACTIVE DRIVERS</p>
              <div className="ps-journey-line" />
            </div>

            <div className="ps-journey-card">
              <div className="ps-journey-imageWrap">
                <div className="ps-journey-ring">
                  <Image src={journey3} alt="Happy customers" className="ps-journey-image" />
                </div>
                <div className="ps-journey-badge" />
              </div>

              <h3 className="ps-journey-number">2K+</h3>
              <p className="ps-journey-label">HAPPY CUSTOMERS</p>
              <div className="ps-journey-line" />
            </div>

            <div className="ps-journey-card">
              <div className="ps-journey-imageWrap">
                <div className="ps-journey-ring">
                  <Image src={journey4} alt="Star rating" className="ps-journey-image" />
                </div>
                <div className="ps-journey-badge" />
              </div>

              <h3 className="ps-journey-number">4.8</h3>
              <p className="ps-journey-label">STAR RATING</p>
              <div className="ps-journey-line" />
            </div>
          </div>
        </div>
      </section>

      <section className="ps-serviceSection">
        <div className="ps-serviceSection__inner">
          <div className="ps-serviceSection__head">
            <h2 className="ps-serviceSection__title">Choose Your Service</h2>
            <p className="ps-serviceSection__subtitle">Flexible delivery options for every need</p>
          </div>

          <div className="ps-serviceSection__grid">
            <article className="ps-serviceCard">
              <div className="ps-serviceCard__icon ps-serviceCard__icon--blue">
                <Package size={34} strokeWidth={2.2} />
              </div>

              <h3 className="ps-serviceCard__name">PakiShare</h3>
              <p className="ps-serviceCard__tag">BUDGET-FRIENDLY SHARED DELIVERY</p>
              <p className="ps-serviceCard__desc">
                Perfect for everyday needs and non-urgent shipments
              </p>

              <div className="ps-serviceCard__price">As low as PHP 50</div>

              <ul className="ps-serviceCard__list">
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Shared delivery route
                </li>
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Same-day delivery
                </li>
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Up to 5kg parcels
                </li>
              </ul>
            </article>

            <article className="ps-serviceCard ps-serviceCard--featured">
              <div className="ps-serviceCard__badge">
                <span>*</span>
                <span>MOST POPULAR</span>
              </div>

              <div className="ps-serviceCard__icon ps-serviceCard__icon--orange">
                <Zap size={34} strokeWidth={2.2} />
              </div>

              <h3 className="ps-serviceCard__name ps-serviceCard__name--dark">PakiExpress</h3>
              <p className="ps-serviceCard__tag ps-serviceCard__tag--green">
                PRIORITY DELIVERY FOR URGENT SHIPMENTS
              </p>
              <p className="ps-serviceCard__desc">Fast and dedicated delivery when time matters</p>

              <div className="ps-serviceCard__price">As low as PHP 150</div>

              <ul className="ps-serviceCard__list">
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Direct delivery
                </li>
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Within 2 hours
                </li>
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Real-time tracking
                </li>
              </ul>
            </article>

            <article className="ps-serviceCard">
              <div className="ps-serviceCard__icon ps-serviceCard__icon--purple">
                <Briefcase size={34} strokeWidth={2.2} />
              </div>

              <h3 className="ps-serviceCard__name">PakiBusiness</h3>
              <p className="ps-serviceCard__tag">BULK SOLUTIONS FOR BUSINESSES</p>
              <p className="ps-serviceCard__desc">Customized logistics for your business needs</p>

              <div className="ps-serviceCard__price">Custom pricing</div>

              <ul className="ps-serviceCard__list">
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Volume discounts
                </li>
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> Dedicated support
                </li>
                <li>
                  <CheckCircle size={22} strokeWidth={2.2} /> API integration
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="ps-why">
        <div className="ps-why__inner">
          <div className="ps-why__head">
            <h2 className="ps-why__title">Why Choose PakiShip?</h2>
            <p className="ps-why__subtitle">
              Built with cutting-edge technology for seamless logistics
            </p>
          </div>

          <div className="ps-why__grid">
            <article className="ps-whyCard">
              <div className="ps-whyCard__imageWrap">
                <Image src={why1} alt="Fast Delivery" className="ps-whyCard__image" />
              </div>

              <h3 className="ps-whyCard__title">Fast Delivery</h3>
              <p className="ps-whyCard__desc">
                Same-day delivery for Metro
                <br />
                Manila and nearby areas
              </p>
            </article>

            <article className="ps-whyCard">
              <div className="ps-whyCard__imageWrap">
                <Image src={why2} alt="Secure Handling" className="ps-whyCard__image" />
              </div>

              <h3 className="ps-whyCard__title">Secure Handling</h3>
              <p className="ps-whyCard__desc">
                Your items are protected with
                <br />
                our delivery guarantee
              </p>
            </article>

            <article className="ps-whyCard">
              <div className="ps-whyCard__imageWrap">
                <Image src={why3} alt="Real-time Tracking" className="ps-whyCard__image" />
              </div>

              <h3 className="ps-whyCard__title">
                Real-time
                <br />
                Tracking
              </h3>
              <p className="ps-whyCard__desc">
                Track your parcels with live GPS
                <br />
                updates
              </p>
            </article>

            <article className="ps-whyCard">
              <div className="ps-whyCard__imageWrap">
                <Image src={why4} alt="Trusted Drivers" className="ps-whyCard__image" />
              </div>

              <h3 className="ps-whyCard__title">Trusted Drivers</h3>
              <p className="ps-whyCard__desc">
                Background-checked and
                <br />
                trained delivery partners
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="ps-how">
        <div className="ps-how__inner">
          <div className="ps-how__head">
            <h2 className="ps-how__title">How It Works</h2>
            <p className="ps-how__subtitle">Get started in three simple steps</p>
          </div>

          <div className="ps-how__grid">
            <article className="ps-howCard">
              <div className="ps-howCard__badge">1</div>

              <div className="ps-howCard__iconWrap">
                <Smartphone className="ps-howCard__icon ps-howCard__icon--blue" strokeWidth={2.2} />
              </div>

              <h3 className="ps-howCard__title">Book Your Delivery</h3>
              <p className="ps-howCard__desc">
                Enter pickup and delivery details through
                <br />
                our easy-to-use platform
              </p>
            </article>

            <article className="ps-howCard">
              <div className="ps-howCard__badge">2</div>

              <div className="ps-howCard__iconWrap">
                <Search className="ps-howCard__icon ps-howCard__icon--orange" strokeWidth={2.2} />
              </div>

              <h3 className="ps-howCard__title">Track in Real-Time</h3>
              <p className="ps-howCard__desc">
                Watch your parcel&apos;s journey with live GPS
                <br />
                tracking
              </p>
            </article>

            <article className="ps-howCard">
              <div className="ps-howCard__badge">3</div>

              <div className="ps-howCard__iconWrap">
                <CheckCircle2 className="ps-howCard__icon ps-howCard__icon--green" strokeWidth={2.2} />
              </div>

              <h3 className="ps-howCard__title">Receive Safely</h3>
              <p className="ps-howCard__desc">
                Get your package delivered safely with
                <br />
                proof of delivery
              </p>
            </article>
          </div>
        </div>
      </section>

      <footer className="ps-footer">
        <div className="ps-footer__inner">(c) 2026 PAKISHIP. ALL RIGHTS RESERVED.</div>
      </footer>
    </main>
  );
}


