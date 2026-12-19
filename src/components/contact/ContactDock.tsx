"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Mail, MessageCircle } from "lucide-react";
import { emailLink, whatsappLink } from "@/lib/contact-links";
import "./contact-dock.css";

export default function ContactDock() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > Math.max(320, window.innerHeight * .8));
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); };
  }, []);

  if (pathname === "/contact" || (pathname === "/" && !scrolled)) return null;

  return (
    <aside className="nuovo-contact-dock" aria-label="Quick contact">
      <a href={emailLink()} aria-label="Email NUOVO" title="Email NUOVO"><Mail size={20} aria-hidden="true" /></a>
      <a className="nuovo-dock-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><MessageCircle size={22} aria-hidden="true" /></a>
    </aside>
  );
}
