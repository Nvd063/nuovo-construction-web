"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".nuovo-about-hero-copy > *", {
        y: 18,
        duration: .75,
        stagger: .08,
        ease: "power3.out",
      });

      gsap.from(".nuovo-about-hero-image img", {
        scale: 1.035,
        duration: 1.4,
        ease: "power2.out",
      });

      root.current?.querySelectorAll<HTMLElement>("[data-about-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 22,
          duration: .8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      const steps = root.current?.querySelectorAll<HTMLElement>(".nuovo-about-step");
      if (steps?.length) {
        gsap.from(steps, {
          y: 16,
          stagger: .1,
          duration: .65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".nuovo-about-steps",
            start: "top 84%",
            once: true,
          },
        });
      }
    });

    return () => media.revert();
  }, { scope: root });

  return <div ref={root} className="nuovo-about-page">{children}</div>;
}
