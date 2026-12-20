"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import "./trusted-clients.css";

const clients = [
  {
    name: "Arcade Homes",
    logo: "/images/clients/arcade-homes.webp",
  },
  {
    name: "Zara Shahjahan",
    logo: "/images/clients/zara-shahjahan.webp",
  },
  {
    name: "Dua Construction Services",
    logo: "/images/clients/dua-construction.webp",
  },
  {
    name: "MARIA.B.",
    logo: "/images/clients/maria-b.webp",
  },
];

export default function TrustedClients() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="nuovo-trusted-clients"
      aria-labelledby="trusted-clients-title"
    >
      <div className="nuovo-editorial-container">
        <div className="nuovo-partners-heading">
          <h2 id="trusted-clients-title">
            Trusted Clients <em>&amp; Partners.</em>
          </h2>

          <button
            type="button"
            className="nuovo-marquee-control"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play logos" : "Pause logos"}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>

        <div className="nuovo-partners-viewport">
          <div
            className={`nuovo-partners-track ${
              paused ? "is-paused" : ""
            }`}
          >
            {[0, 1].map((group) => (
              <ul
                key={group}
                className="nuovo-partners-group"
                aria-hidden={group === 1 ? true : undefined}
              >
                {clients.map((client) => (
                  <li key={client.name}>
                    <div className="nuovo-partner-logo">
                      <Image
                        src={client.logo}
                        alt={group === 0 ? client.name : ""}
                        fill
                        sizes="200px"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}