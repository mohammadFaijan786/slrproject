import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Shared animations for redesigned areas only — does not touch approved Hero/Stats. */
export default function ScrollMotion({ children, className = "" }) {
  const host = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".neo-reveal");

      elements.forEach((element, index) => {
        // Slightly stagger content; geometry remains stable at rest.
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 44,
            scale: 0.985,
            rotationX: 2,
            transformPerspective: 900,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotationX: 0,
            duration: 1.05,
            delay: (index % 3) * 0.055,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // Count simple numeric KPIs while preserving their exact final copy.
      gsap.utils.toArray(".neo-duo-metrics b, .neo-product-metric strong").forEach((el) => {
        const finalText = el.textContent.trim();
        const match = finalText.match(/^(\d+(?:\.\d+)?)(\s*[^\d–-]*)$/);
        if (!match) return; // Do not change power ranges or technical strings.
        const target = Number(match[1]);
        const suffix = match[2];
        const decimals = (match[1].split(".")[1] || "").length;
        const state = { number: 0 };
        gsap.to(state, {
          number: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
          onUpdate: () => { el.textContent = `${state.number.toFixed(decimals)}${suffix}`; },
          onComplete: () => { el.textContent = finalText; },
        });
      });

      // Carefully limited parallax on large visuals.
      gsap.utils.toArray(".neo-about-visual > img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });
    }, host);

    return () => ctx.revert();
  }, []);

  return <div className={className} ref={host}>{children}</div>;
}
