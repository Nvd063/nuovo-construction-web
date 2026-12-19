import {
  Building2,
  Compass,
  Handshake,
  HardHat,
  House,
  Sofa,
  Wrench,
} from "lucide-react";

const services = [
  { name: "A+ Construction Services", icon: HardHat },
  { name: "Construction Services", icon: Building2 },
  { name: "Renovation Services", icon: Wrench },
  { name: "Architectural Design", icon: Compass },
  { name: "Interior Designing", icon: Sofa },
  { name: "Exterior Designing", icon: House },
  { name: "Property Buying & Selling", icon: Handshake },
];

export default function ServicesOverview() {
  return (
    <section
      id="services-overview"
      className="nuovo-services-overview"
      aria-labelledby="nuovo-services-overview-title"
    >
      <div className="nuovo-services-inner">
        <h2 id="nuovo-services-overview-title" className="sr-only">
          Construction, architecture and design services
        </h2>
        <ul className="nuovo-service-grid">
          {services.map(({ name, icon: Icon }) => (
            <li key={name}>
              <Icon size={36} strokeWidth={1.3} aria-hidden="true" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
