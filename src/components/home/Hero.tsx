"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { heroSlides } from "./hero-slides";
import ServicesOverview from "./ServicesOverview";
import "./hero.css";

gsap.registerPlugin(useGSAP);

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const slideDuration = 6500;

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [slides, setSlides] = useState<{
    current: number;
    previous: number | null;
  }>({ current: 0, previous: null });
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  const playing = !paused && !reducedMotion;

  useEffect(() => {
    if (!playing) return;

    const timer = window.setTimeout(() => {
      setSlides(({ current }) => ({
        previous: current,
        current: (current + 1) % heroSlides.length,
      }));
    }, slideDuration);

    return () => window.clearTimeout(timer);
  }, [playing, slides.current]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".nuovo-hero-copy > *", {
          y: 20,
          stagger: 0.09,
          duration: 0.85,
          ease: "power3.out",
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  function selectSlide(index: number) {
    setPaused(true);
    setSlides((old) =>
      old.current === index ? old : { previous: old.current, current: index },
    );
  }

  const visibleSlides =
    slides.previous === null
      ? [slides.current]
      : [slides.previous, slides.current];

  return (
    <section
      ref={root}
      className="nuovo-hero"
      data-slide={slides.current}
      aria-labelledby="nuovo-hero-title"
    >
      <div className="nuovo-hero-media">
        {visibleSlides.map((index) => {
          const slide = heroSlides[index];
          const active = index === slides.current;

          return (
            <div
              key={slide.image}
              className={[
                "nuovo-hero-image",
                active ? "is-active" : "is-previous",
                active && slides.previous !== null ? "is-switched" : "",
              ].join(" ")}
              aria-hidden={!active}
            >
              <Image
                src={slide.image}
                alt={active ? slide.alt : ""}
                fill
                sizes="100vw"
                loading={active ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                style={{ objectPosition: slide.position }}
              />
            </div>
          );
        })}
      </div>

      <div className="nuovo-hero-shade" aria-hidden="true" />

      <div className="nuovo-hero-inner">
        <div className="nuovo-hero-copy">
          <p className="nuovo-hero-eyebrow">
            Architecture <span>·</span> Construction <span>·</span> Interior{" "}
            <span>·</span> Renovation
          </p>

          <h1 id="nuovo-hero-title">
            Building Better
            <em>Living Spaces.</em>
          </h1>

          <p className="nuovo-hero-description">
            A+ Constructions Services, Renovation, Interior &amp; Exterior
            Designing, and Property Buying &amp; Selling — all under one roof.
          </p>

          <div className="nuovo-hero-actions">
            <Link href="/contact" className="nuovo-hero-primary">
              Start a Project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/projects" className="nuovo-hero-secondary">
              <span className="nuovo-hero-project-icon">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
              Explore Projects
            </Link>
          </div>
        </div>

        <div
          className="nuovo-hero-controls"
          role="group"
          aria-label="Hero image controls"
        >
          {heroSlides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              className={slides.current === i ? "is-selected" : ""}
              aria-label={`Show ${slide.label}`}
              aria-pressed={slides.current === i}
              onClick={() => selectSlide(i)}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}

          {!reducedMotion && (
            <button
              type="button"
              className="nuovo-hero-play"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => setPaused((value) => !value)}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
        </div>

        <p className="nuovo-hero-concept">
          Architectural concept visualization
        </p>

        <a href="#home-content" className="nuovo-hero-scroll">
          <span>Scroll Down</span>
          <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>
      <ServicesOverview />
    </section>
  );
}
