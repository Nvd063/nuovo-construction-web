import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import HomeMotion from "./HomeMotion";
import ServicesExplorer from "./ServicesExplorer";
import "./home-content.css";
import TrustedClients from "./TrustedClients";

export default function HomeContent() {
  return (
    <HomeMotion>
      <section
        className="nuovo-studio-intro"
        aria-labelledby="nuovo-studio-title"
      >
        <div className="nuovo-editorial-container nuovo-studio-grid">
          <div className="nuovo-studio-copy" data-home-reveal>
            <p className="nuovo-home-eyebrow">About NUOVO</p>
            <h2 id="nuovo-studio-title" className="nuovo-home-heading">
              Thoughtful design.
              <br />
              <em>Purposeful spaces.</em>
            </h2>
            <p className="nuovo-home-paragraph">
              NUOVO Construction Services brings architecture, construction,
              renovation and interior &amp; exterior design together to shape
              spaces around the way you live.
            </p>
            <p className="nuovo-home-paragraph">
              Led by Mubeen Mughal, our approach considers each project from its
              first ideas and structural requirements to its finishing details.
            </p>
            <Link href="/about" className="nuovo-editorial-link">
              About the studio <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>

          <figure className="nuovo-studio-figure" data-home-reveal>
            <div className="nuovo-studio-photo">
              <Image
                src="/images/home/studio-model.webp"
                alt="Architectural concept model on a studio worktable with plans and material samples"
                fill
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1200px) 43vw, 560px"
              />
            </div>
            <figcaption>Architectural design concept</figcaption>
          </figure>
        </div>
      </section>

      <ServicesExplorer />
      <TrustedClients />
      {/* <section className="nuovo-home-cta" aria-labelledby="nuovo-home-cta-title">
        <div className="nuovo-editorial-container nuovo-cta-inner" data-home-reveal>
          <div>
            <p className="nuovo-home-eyebrow">Start a project</p>
            <h2 id="nuovo-home-cta-title" className="nuovo-home-heading">
              Your vision.<br /><em>Let&apos;s bring it to life.</em>
            </h2>
          </div>
          <Link href="/contact" className="nuovo-home-cta-button">
            Tell us about your project <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section> */}
    </HomeMotion>
  );
}
