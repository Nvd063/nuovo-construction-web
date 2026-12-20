"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FooterMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const items = root.current?.querySelectorAll<HTMLElement>("[data-footer-reveal]");
      items?.forEach((item) => {
        gsap.from(item, {
          y: 18,
          duration: .7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 93%",
            once: true,
          },
        });
      });
    });

    return () => media.revert();
  }, { scope: root });

  return <footer ref={root} className="nuovo-footer" id="site-footer">{children}</footer>;
}
