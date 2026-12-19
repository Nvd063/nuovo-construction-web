export const projectCategories = [
  "Architecture",
  "Interior Design",
  "Renovation",
  "Exterior Design",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectConcept = {
  slug: string;
  title: string;
  category: ProjectCategory;
  image: string;
  alt: string;
  description: string;
  narrative: string;
  highlights: readonly { title: string; text: string }[];
};

export const projectConcepts: readonly ProjectConcept[] = [
  {
    slug: "the-modern-residence",
    title: "The Modern Residence",
    category: "Architecture",
    image: "/images/projects/modern-residence.webp",
    alt: "Architectural concept of a contemporary residence with limestone walls, timber screens and landscaped gardens",
    description: "A residential architecture concept exploring balanced volumes, filtered daylight and a calm material palette.",
    narrative: "This design concept imagines a home where geometric volumes frame the garden and create sheltered transitions between indoor and outdoor space. The visual composition explores a contrast between light limestone, deep shadows and warm timber. Large openings invite daylight while the cantilevered upper level creates a shaded terrace.",
    highlights: [
      { title: "Material expression", text: "Light stone, concrete and timber create contrast without adding unnecessary ornament." },
      { title: "Spatial character", text: "Sheltered terraces and generous openings emphasize the relationship between the home and its landscape." },
      { title: "Natural light", text: "The arrangement explores how daylight and shadows can define the building throughout the day." },
    ],
  },
  {
    slug: "the-sculpted-interior",
    title: "The Sculpted Interior",
    category: "Interior Design",
    image: "/images/projects/sculpted-interior.webp",
    alt: "Interior design concept with a sculptural curved staircase, natural stone and warm timber details",
    description: "A refined interior concept shaped by sculptural forms, warm materials and natural light.",
    narrative: "This interior concept uses a sculptural staircase as the organizing feature of a double-height living space. The palette pairs restrained ivory finishes with tactile timber and warm metallic details. The aim is a calm atmosphere in which circulation, natural light and material texture are part of the central design.",
    highlights: [
      { title: "Sculptural form", text: "A curved stair becomes a visual anchor and helps define circulation." },
      { title: "Material harmony", text: "Natural stone and timber introduce warmth into a composed neutral palette." },
      { title: "Light and depth", text: "Tall openings and layered lighting explore changing textures and shadows." },
    ],
  },
  {
    slug: "the-renewed-living-space",
    title: "The Renewed Living Space",
    category: "Renovation",
    image: "/images/projects/renewed-living-space.webp",
    alt: "Renovation design concept of a contemporary kitchen and dining space with walnut cabinetry and limestone surfaces",
    description: "A renovation concept reimagining everyday living through purposeful layouts and contemporary finishes.",
    narrative: "This concept explores how an existing kitchen and dining area could be refreshed with a coherent material palette, defined storage and a central gathering point. Considered lighting and layered textures support both practical use and a more inviting visual experience. Any real renovation would depend on the existing building, measured dimensions and client requirements.",
    highlights: [
      { title: "Practical layout", text: "The concept groups preparation, storage and social space around a central island." },
      { title: "Refined finishes", text: "Timber cabinetry and light stone surfaces provide a cohesive visual direction." },
      { title: "Everyday comfort", text: "Warm lighting and clear circulation support the different activities of the room." },
    ],
  },
  {
    slug: "the-private-courtyard",
    title: "The Private Courtyard",
    category: "Exterior Design",
    image: "/images/projects/private-courtyard.webp",
    alt: "Exterior design concept with landscaped courtyard, architectural stone wall, reflecting water and mature tree",
    description: "A tranquil exterior concept built around greenery, architectural screening and reflective surfaces.",
    narrative: "This exterior concept brings architectural boundaries and landscape into a composed courtyard. A mature tree, reflective water and carefully positioned walls create a sense of enclosure. Timber screening and stone surfaces introduce rhythm, texture and opportunities for changing shadows throughout the day.",
    highlights: [
      { title: "Landscape integration", text: "Greenery softens the architectural geometry and provides a natural focal point." },
      { title: "Privacy and openness", text: "Screening and carefully framed openings explore a balance between enclosure and connection." },
      { title: "Exterior detailing", text: "Stone, timber and subtle lighting create a restrained and coordinated atmosphere." },
    ],
  },
];

export function getProjectConcept(slug: string) {
  return projectConcepts.find((project) => project.slug === slug);
}
