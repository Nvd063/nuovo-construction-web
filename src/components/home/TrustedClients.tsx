import Image from "next/image";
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
  return (
    <section
      className="nuovo-trusted-clients"
      aria-labelledby="trusted-clients-title"
    >
      <div className="nuovo-editorial-container">

        <h2 id="trusted-clients-title" data-home-reveal>
          Trusted Clients <em>&amp; Partners.</em>
        </h2>

        <ul className="nuovo-clients-grid" data-home-reveal>
          {clients.map((client) => (
            <li key={client.name} className="nuovo-client-card">
              <div className="nuovo-client-logo">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  sizes="(max-width: 640px) 45vw, 22vw"
                />
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}