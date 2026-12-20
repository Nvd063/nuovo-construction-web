import Image from "next/image";
import "./trusted-clients.css";

const clients = [
  {
    id: "arcade",
    name: "Arcade Homes",
    logo: "/images/clients/arcade-homes.webp",
  },
  {
    id: "zara",
    name: "Zara Shahjahan",
    logo: "/images/clients/zara-shahjahan.webp",
  },
  {
    id: "dua",
    name: "Dua Construction Services",
    logo: "/images/clients/dua-construction.webp",
  },
  {
    id: "maria",
    name: "MARIA.B.",
    logo: "/images/clients/maria-b.webp",
  },
];

export default function TrustedClients() {
  return (
    <section
      className="nuovo-trusted-clients"
      aria-labelledby="partners-title"
    >
      <div className="nuovo-editorial-container">

        <h2 id="partners-title" className="nuovo-partners-title">
          Trusted Clients <em>&amp; Partners.</em>
        </h2>

        <div className="nuovo-partners-grid">
          {clients.map((client) => (
            <div
              key={client.id}
              className={`nuovo-partner-image partner-${client.id}`}
            >
              <Image
                src={client.logo}
                alt={client.name}
                fill
                sizes="(max-width: 767px) 45vw, 220px"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
} 