"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import "./preloader.css";

export default function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
    ) {
      return;
    }

    if (sessionStorage.getItem("nuovo-intro")) return;

    sessionStorage.setItem("nuovo-intro", "seen");

    const frame = requestAnimationFrame(() => {
      setVisible(true);
    });

    const timeout = window.setTimeout(() => {
      setVisible(false);
    }, 1000);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="nuovo-preloader" aria-hidden="true">
      <div className="nuovo-preloader-frame" />

      <div className="nuovo-preloader-content">
        <Image
          src="/images/brand/nuovo-mark.webp"
          alt=""
          width={100}
          height={120}
        />

        <span className="nuovo-preloader-name">
          NUOVO
        </span>

        <div className="nuovo-preloader-track">
          <div />
        </div>

        <span className="nuovo-preloader-caption">
          Designed with purpose
        </span>
      </div>
    </div>
  );
}