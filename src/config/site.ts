export const siteConfig = {
  name: "NUOVO",
  legalName: "NUOVO Construction Services",

  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, ""),

  description:
    "NUOVO Construction Services provides A+ construction, architectural design, renovation, interior and exterior designing, and property buying and selling services.",

  owner: "Mubeen Mughal",

  phone: {
    display: "0314 4404057",
    international: "+923144404057",
    whatsapp: "923144404057",
  },

  locale: "en_PK",
  country: "Pakistan",

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Studio", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Start a Project", href: "/contact" },
  ],

  services: [
    "A+ Construction Services",
    "Construction Services",
    "Renovation Services",
    "Architectural Design",
    "Interior Designing",
    "Exterior Designing",
    "Property Buying & Selling",
    "Turnkey Solutions",
  ],
} as const;