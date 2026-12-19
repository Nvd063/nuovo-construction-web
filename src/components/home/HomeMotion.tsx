"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const blocks = root.current?.querySelectorAll<HTMLElement>("[data-home-reveal]");
      blocks?.forEach((block) => {
        gsap.from(block, {
          y: 24,
          duration: .85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 88%",
            once: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, { scope: root });

  return <div ref={root} className="nuovo-home-content" id="home-content">{children}</div>;
}
