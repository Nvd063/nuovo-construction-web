"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll({
  children,
}: {
  children: ReactNode;
}) {
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis: Lenis | null = null;

    const initialize = () => {
      lenis?.destroy();
      lenis = null;

      if (media.matches) return;

      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: true,
        anchors: true,
      });
    };

    initialize();

    media.addEventListener("change", initialize);

    return () => {
      lenis?.destroy();
      media.removeEventListener("change", initialize);
    };
  }, []);

  return <>{children}</>;
}