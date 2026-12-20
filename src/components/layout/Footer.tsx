import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { contactConfig, contactServices } from "@/config/contact";
import { emailLink, whatsappLink } from "@/lib/contact-links";
import FooterMotion from "./FooterMotion";

import "./footer.css";

export default function Footer() {
  const services = contactServices.filter((service) => service !== "Not sure yet");

  return (
    <FooterMotion>
      <div className="nuovo-footer-shell">
        <div className="nuovo-footer-cta" data-footer-reveal>
          <h2>Let&apos;s build <em>something meaningful.</em></h2>
          <Link href="/contact" className="nuovo-footer-primary">
            Start a Project <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>

        <div className="nuovo-footer-grid">
          <div className="nuovo-footer-brand" data-footer-reveal>
            <Link href="/" aria-label="NUOVO Construction Services — Home">
              <Image
                src="/images/brand/nuovo-logo.webp"
                alt="NUOVO Construction Services"
                width={535}
                height={122}
                sizes="(max-width: 640px) 185px, 230px"
              />
            </Link>
            <p>Architecture, design and construction solutions for thoughtful living spaces.</p>
          </div>

          <nav className="nuovo-footer-navigation" aria-label="Footer navigation" data-footer-reveal>
            <h2>Explore</h2>
            <ul>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.href === "/contact" ? "Contact" : item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="nuovo-footer-services" aria-label="Explore services" data-footer-reveal>
            <h2>Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service}>
                  <Link href={`/contact?service=${encodeURIComponent(service)}`}>{service}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nuovo-footer-contact" data-footer-reveal>
            <h2>Get in touch</h2>
            <address>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} aria-hidden="true" />
                <span>WhatsApp<small>{contactConfig.phoneDisplay}</small></span>
                <ArrowUpRight className="nuovo-footer-contact-arrow" size={14} aria-hidden="true" />
              </a>
              <a href={emailLink()}>
                <Mail size={17} aria-hidden="true" />
                <span>Email<small>{contactConfig.email}</small></span>
                <ArrowUpRight className="nuovo-footer-contact-arrow" size={14} aria-hidden="true" />
              </a>
              <a href={`tel:${contactConfig.phoneInternational}`}>
                <Phone size={17} aria-hidden="true" />
                <span>Call<small>{contactConfig.phoneDisplay}</small></span>
              </a>
            </address>
          </div>
        </div>

        <div className="nuovo-footer-bottom">
          <p>© {contactConfig.company}. All rights reserved.</p>
          <a href="#main-content" className="nuovo-footer-top">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </FooterMotion>
  );
}
