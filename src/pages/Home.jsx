import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SolarStats from "../components/SolarStats.jsx";
import "./Home.css";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const houseRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(".slr-hero__eyebrow", {
        opacity: 0,
        y: 25,
        duration: 0.7,
      })
        .from(
          ".slr-hero__line span",
          {
            yPercent: 115,
            duration: 0.95,
            stagger: 0.14,
          },
          "-=0.35"
        )
        .from(
          ".slr-hero__tagline",
          {
            opacity: 0,
            y: 18,
            scale: 0.82,
            transformOrigin: "left center",
            ease: "back.out(1.55)",
            duration: 0.85,
          },
          "-=0.45"
        )
        .from(
          ".slr-hero__desc, .slr-hero__actions",
          {
            opacity: 0,
            y: 20,
            stagger: 0.14,
            duration: 0.7,
          },
          "-=0.45"
        )
        .from(
          ".slr-hero__visual",
          {
            opacity: 0,
            x: 65,
            scale: 0.9,
            duration: 1.3,
          },
          0.15
        )
        .from(
          ".slr-hero__glass-card",
          {
            opacity: 0,
            y: 25,
            scale: 0.9,
            duration: 0.7,
            stagger: 0.2,
          },
          "-=0.4"
        );

      gsap.to(".slr-hero__orbit--one", {
        rotation: 360,
        repeat: -1,
        duration: 65,
        ease: "none",
      });

      gsap.to(".slr-hero__orbit--two", {
        rotation: -360,
        repeat: -1,
        duration: 90,
        ease: "none",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (
      e.pointerType !== "mouse" ||
      !houseRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(houseRef.current, {
      rotationY: x * 9,
      rotationX: -y * 7,
      x: x * 15,
      y: y * 12,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (!houseRef.current) return;

    gsap.to(houseRef.current, {
      rotationX: 0,
      rotationY: 0,
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <main ref={heroRef}>
      {/* HERO SECTION — your existing design */}
      <section className="slr-hero" id="home">
        <div className="slr-hero__grid" aria-hidden="true" />
        <div className="slr-hero__glow slr-hero__glow--one" aria-hidden="true" />
        <div className="slr-hero__glow slr-hero__glow--two" aria-hidden="true" />

        <div className="slr-hero__container">
          <div className="slr-hero__content">
            <div className="slr-hero__eyebrow">
              <span className="slr-hero__pulse" />
              ALMM LIST-I APPROVED · BIS REGISTERED
            </div>

            <h1 className="slr-hero__title">
              {["Solar Panel", "Manufacturer", "in Rajasthan:"].map((line) => (
                <span className="slr-hero__line" key={line}>
                  <span>{line} </span>
                </span>
              ))}
              <span className="slr-hero__tagline" style={{ display: "block" }}>
                ALMM-Approved <span>Bifacial N-TOPCon Modules</span>
              </span>
            </h1>

            <p className="slr-hero__desc">
              SLR Solar Pvt. Ltd. is an Indian solar PV module manufacturer based in Kishangarh, Rajasthan. Our bifacial N-TOPCon G12R modules are ALMM List-I approved, BIS-registered and made with automated production and quality checks at every stage.
            </p>

            <div className="slr-hero__actions">
              <Link to="/contact-us" className="slr-hero__btn-primary">
                Request Quote
                <span className="slr-hero__arrow">↗</span>
              </Link>
              <Link to="/products" className="slr-hero__btn-secondary">
                View Product
                <span>→</span>
              </Link>
              <Link to="/factory-video" className="slr-hero__btn-secondary">
                Watch Factory Video <span>↗</span>
              </Link>
            </div>

            <div className="slr-hero__footer">
              <span className="slr-hero__footer-line" />
              1,020 MW ANNUAL CAPACITY
            </div>
          </div>

          <div
            className="slr-hero__visual"
            onPointerMove={handleMouseMove}
            onPointerLeave={handleMouseLeave}
          >
            <div className="slr-hero__orbit slr-hero__orbit--one" />
            <div className="slr-hero__orbit slr-hero__orbit--two" />
            <div className="slr-hero__sunlight" />
            <div className="slr-hero__platform" />

            <div className="slr-hero__tilt" ref={houseRef}>
              <img
                className="slr-hero__house"
                src="/images/home-main.webp"
                alt="Modern solar-powered home"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            <div className="slr-hero__glass-card slr-hero__glass-card--top">
              <span className="slr-hero__card-icon">☀</span>
              <div>
                <strong>N-TOPCon G12R</strong>
                <small>610–635 Wp</small>
              </div>
            </div>

            <div className="slr-hero__glass-card slr-hero__glass-card--bottom">
              <span className="slr-hero__card-icon slr-hero__card-icon--green">
                ↗
              </span>
              <div>
                <strong>30-YEAR PERFORMANCE WARRANTY</strong>
                <small>Subject to terms</small>
              </div>
            </div>

            <span className="slr-hero__spark slr-hero__spark--one" />
            <span className="slr-hero__spark slr-hero__spark--two" />
          </div>
        </div>

        <div className="slr-hero__bottom-line" />
      </section>

      {/* NEW: Animated specifications + Three.js solar panel */}
      <SolarStats />

      {/* Your About / Products / Manufacturing / other sections can go here */}
    </main>
  );
}
