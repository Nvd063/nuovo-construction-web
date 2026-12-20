export type HomeService = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export const homeServices: HomeService[] = [
  {
    slug: "a-plus-construction",
    name: "A+ Construction Services",
    description: "Build with attention to structural work, material selection, detailing and finishing, with each stage planned around the project's requirements.",
    image: "/images/home/construction.webp",
    imageAlt: "Concept visualization of a contemporary concrete residence under construction",
  },
  // {
  //   slug: "construction",
  //   name: "Construction Services",
  //   description: "From groundwork and grey structure to finishing, NUOVO offers coordinated construction support for your property.",
  //   image: "/images/home/construction.webp",
  //   imageAlt: "Residential construction concept showing its concrete structural framework",
  // },
  {
    slug: "renovation",
    name: "Renovation Services",
    description: "Refresh existing spaces through considered layout changes, material upgrades and contemporary finishes that complement the building.",
    image: "/images/home/renovation-interior.webp",
    imageAlt: "Renovation concept featuring warm stone, walnut finishes and contemporary furnishings",
  },
  {
    slug: "architectural-design",
    name: "Architectural Design",
    description: "Explore building layouts, proportions, natural light, circulation and material palettes, bringing your architectural brief into a cohesive design.",
    image: "/images/home/studio-model.webp",
    imageAlt: "Architectural scale model and concept plans on a design studio table",
    imagePosition: "50% 58%",
  },
  {
    slug: "interior-designing",
    name: "Interior Designing",
    description: "Create expressive, practical interiors through space planning, thoughtful lighting, finishes, furniture and a cohesive material palette.",
    image: "/images/home/renovation-interior.webp",
    imageAlt: "Luxury residential interior design concept with natural stone and bespoke wood cabinetry",
  },
  {
    slug: "exterior-designing",
    name: "Exterior Designing",
    description: "Bring character to your property's exterior through façade composition, materials, entrances, lighting and outdoor spaces.",
    image: "/images/home/property-exterior.webp",
    imageAlt: "Contemporary home exterior concept with landscaped entrance and stone cladding",
  },
  {
    slug: "property-buying-selling",
    name: "Property Buying & Selling",
    description: "Discuss your property requirements and explore buying or selling opportunities suited to your goals.",
    image: "/images/home/property-buy-sell.webp",
    imageAlt: "Illustrative residential property concept, not an active property listing",
  },
  {
    slug: "turnkey-solutions",
    name: "Turnkey Solutions",
    description: "Discuss a coordinated approach to your entire project, from initial design and construction through interior work and final finishes.",
    image: "/images/home/property-turnkey-solution.webp",
    imageAlt: "Concept of a completed contemporary residence with a carefully planned exterior",
  },
];
