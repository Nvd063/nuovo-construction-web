import type { ContactService } from "@/config/contact";

type Service = {
  slug: string;
  name: Exclude<ContactService, "Not sure yet">;
  title: string;
  description: string;
  image: string;
  alt: string;
  introduction: string;
  scope: readonly { title: string; text: string }[];
};

export const services: readonly Service[] = [
  {
    slug: "a-plus-construction",
    name: "A+ Constructions Services",
    title: "A+ Constructions Services in Pakistan",
    description: "Plan your construction project with NUOVO, from understanding your site and requirements to coordinating the build and finishing details.",
    image: "/images/home/construction.webp",
    alt: "Architectural concept illustrating a building under construction",
    introduction: "A well-considered build starts with a clear understanding of the site, intended use and budget. Discuss your plans with NUOVO to define a practical construction scope before work begins.",
    scope: [
      { title: "Construction planning", text: "Discuss site conditions, intended layout, materials and the proposed scope of work." },
      { title: "Build coordination", text: "Consider the sequence of construction, trade requirements and design coordination for the agreed project." },
      { title: "Finishing details", text: "Review surface finishes, fixtures and the details that shape the final space." },
    ],
  },
  {
    slug: "renovation",
    name: "Renovation Services",
    title: "Home & Commercial Renovation Services in Pakistan",
    description: "Explore renovation services by NUOVO for reworking existing spaces, refreshing finishes and improving the way a property functions.",
    image: "/images/home/renovation-interior.webp",
    alt: "Interior design concept with refined finishes and warm lighting",
    introduction: "Renovation is an opportunity to make an existing space work better. We begin with what is already there, identify what needs to change and discuss how to balance the desired improvements with the project budget.",
    scope: [
      { title: "Existing space review", text: "Identify the layout, finishes and functional issues that need attention." },
      { title: "Design direction", text: "Explore practical changes to circulation, storage, lighting and material selections." },
      { title: "Renovation scope", text: "Discuss the work sequence, affected areas and priorities before proceeding." },
    ],
  },
  {
    slug: "architectural-design",
    name: "Architectural Design",
    title: "Architectural Design Services in Pakistan",
    description: "Discuss architectural design with NUOVO, including spatial planning, conceptual layouts, building form and materials tailored to your brief.",
    image: "/images/home/studio-model.webp",
    alt: "Architectural studio concept with a building model",
    introduction: "Architecture connects the way a building looks with the way it is used. NUOVO explores spatial relationships, natural light, circulation and the character of the proposed building through a considered design brief.",
    scope: [
      { title: "Concept development", text: "Explore the building form, spatial requirements and the overall design direction." },
      { title: "Layout planning", text: "Consider room relationships, movement, daylight and the intended use of each area." },
      { title: "Design refinement", text: "Discuss material choices and details as the design direction develops." },
    ],
  },
  {
    slug: "interior-design",
    name: "Interior Designing",
    title: "Interior Design Services in Pakistan",
    description: "Explore NUOVO interior design for residential and commercial spaces, including layouts, finishes, lighting and a cohesive visual direction.",
    image: "/images/home/renovation-interior.webp",
    alt: "Interior concept with contemporary furniture and warm material tones",
    introduction: "Interior design brings functionality and atmosphere together. From everyday circulation to the texture of a finish, each choice should support how you intend to live or work in the space.",
    scope: [
      { title: "Space planning", text: "Consider furniture placement, movement, storage and the needs of the people using the space." },
      { title: "Materials and colours", text: "Explore surfaces, textures and a palette that suits your brief." },
      { title: "Lighting and details", text: "Discuss layered lighting, fixtures and finishing elements that unify the interior." },
    ],
  },
  {
    slug: "exterior-design",
    name: "Exterior Designing",
    title: "Exterior Design Services in Pakistan",
    description: "Explore exterior design with NUOVO, from facade concepts and material choices to entrances, lighting and outdoor spatial relationships.",
    image: "/images/home/property-exterior.webp",
    alt: "Contemporary property exterior design concept",
    introduction: "An exterior establishes the identity of a property and its relationship with the surroundings. NUOVO considers proportion, material contrast, entrances and the transition between indoor and outdoor spaces.",
    scope: [
      { title: "Facade design", text: "Explore elevations, proportions, materials and the visual character of the building." },
      { title: "Entrance and surroundings", text: "Consider approaches, outdoor circulation and the connection to the site." },
      { title: "Exterior finishes", text: "Discuss complementary finishes, exterior fixtures and lighting concepts." },
    ],
  },
  {
    slug: "property-buying-selling",
    name: "Property Buying & Selling",
    title: "Property Buying & Selling Services in Pakistan",
    description: "Discuss your property buying or selling requirements with NUOVO, including property preferences, intended use and potential design or renovation needs.",
    image: "/images/home/property-exterior.webp",
    alt: "Architectural visualization of a contemporary residential property",
    introduction: "Choosing a property involves more than its appearance. Discuss the type of property, the intended use, location preferences and budget with NUOVO. Property information and transaction documents should be independently verified before any commitment.",
    scope: [
      { title: "Buying requirements", text: "Identify the property type, location preferences, budget and intended use." },
      { title: "Selling requirements", text: "Discuss the property details, condition and information needed to present it to prospective buyers." },
      { title: "Design considerations", text: "Consider how layout, finishes or possible renovation may affect your plans for the property." },
    ],
  },
  {
    slug: "turnkey-solutions",
    name: "Turnkey Solutions",
    title: "Turnkey Construction & Design Solutions in Pakistan",
    description: "Discuss a coordinated turnkey project with NUOVO, aligning architectural design, construction, interior and exterior finishing within an agreed scope.",
    image: "/images/home/construction.webp",
    alt: "Conceptual building construction visualization",
    introduction: "A turnkey approach brings related design and construction decisions into one project conversation. Agree on the required deliverables, responsibilities and budget before confirming the work.",
    scope: [
      { title: "Integrated brief", text: "Align the design intent, construction requirements and preferred finishes." },
      { title: "Project stages", text: "Discuss sequencing, responsibilities and decision points across the agreed scope." },
      { title: "Completion planning", text: "Define the required finishing details, review steps and handover expectations." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
