"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
  const [active, setActive] = useState(0);

  const changeClient = (direction: number) => {
    setActive(
      (current) =>
        (current + direction + clients.length) % clients.length
    );
  };

  return (
    <section className="nuovo-trusted-clients">
      <div className="nuovo-editorial-container">

        <h2 className="nuovo-partners-title">
          Trusted Clients <em>&amp; Partners.</em>
        </h2>

        {/* Desktop */}
        <div className="nuovo-partners-desktop">
          {clients.map((client) => (
            <div key={client.name} className="nuovo-partner-image">
              <Image
                src={client.logo}
                alt={client.name}
                fill
                sizes="220px"
              />
            </div>
          ))}
        </div>

        {/* Mobile spotlight */}
        <div className="nuovo-partners-mobile">

          <button
            onClick={() => changeClient(-1)}
            aria-label="Previous client"
            className="nuovo-partner-arrow"
          >
            <ArrowLeft size={20} />
          </button>

          <div
            className="nuovo-partner-spotlight"
            key={active}
            aria-live="polite"
          >
            <div className="nuovo-spotlight-image">
              <Image
                src={clients[active].logo}
                alt={clients[active].name}
                fill
                sizes="220px"
              />
            </div>

            <p>{clients[active].name}</p>
          </div>

          <button
            onClick={() => changeClient(1)}
            aria-label="Next client"
            className="nuovo-partner-arrow"
          >
            <ArrowRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
}