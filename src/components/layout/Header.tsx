"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { siteConfig } from "@/config/site";

import "./header.css";

export default function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      menuPanel.current?.querySelector("a")?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }

      if (event.key === "Tab") {
        const links = Array.from(
          menuPanel.current?.querySelectorAll<HTMLElement>(
            "a[href], button"
          ) ?? []
        );

        const elements = [
          menuButton.current,
          ...links,
        ].filter(Boolean) as HTMLElement[];

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`nuovo-header ${
        scrolled ? "is-scrolled" : ""
      } ${open ? "is-open" : ""}`}
    >
      <div className="nuovo-header-inner">
        <Link
          href="/"
          className="nuovo-brand"
          aria-label="NUOVO Construction Services — Home"
          onClick={() => setOpen(false)}
          tabIndex={open ? -1 : undefined}
        >
          <Image
            src="/images/brand/nuovo-logo.webp"
            alt="NUOVO Construction Services"
            width={535}
            height={122}
            priority
          />
        </Link>

        <nav
          className="nuovo-desktop-nav"
          aria-label="Main navigation"
        >
          {siteConfig.navigation.slice(0, 3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "active" : ""}
              aria-current={
                isActive(item.href) ? "page" : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="nuovo-header-cta">
          Start a Project
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>

        <button
          ref={menuButton}
          type="button"
          className="nuovo-menu-toggle"
          aria-expanded={open}
          aria-controls="nuovo-mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuPanel}
            id="nuovo-mobile-menu"
            className="nuovo-mobile-menu"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : -20,
            }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
            data-lenis-prevent
          >
            <p className="eyebrow">Explore NUOVO</p>

            <nav aria-label="Mobile navigation">
              {siteConfig.navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 25,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.07,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={
                      isActive(item.href) ? "page" : undefined
                    }
                    className={
                      isActive(item.href) ? "active" : ""
                    }
                  >
                    <span className="nuovo-menu-number">
                      0{index + 1}
                    </span>

                    <span>{item.label}</span>

                    <ArrowUpRight
                      size={24}
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="nuovo-mobile-contact">
              <p className="eyebrow">Let&apos;s build together</p>

              <a href={`tel:${siteConfig.phone.international}`}>
                {siteConfig.phone.display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}