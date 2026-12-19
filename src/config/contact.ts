import { siteConfig } from "@/config/site";

export const contactConfig = {
  email: "nuovodesign221@gmail.com",
  whatsapp: siteConfig.phone.whatsapp,
  phoneDisplay: siteConfig.phone.display,
  phoneInternational: siteConfig.phone.international,
  company: siteConfig.legalName,
} as const;

export const contactServices = [
  "A+ Constructions Services",
  "Renovation Services",
  "Architectural Design",
  "Interior Designing",
  "Exterior Designing",
  "Property Buying & Selling",
  "Turnkey Solutions",
  "Not sure yet",
] as const;

export type ContactService = (typeof contactServices)[number];

export function isContactService(value: string): value is ContactService {
  return contactServices.some(service => service === value);
}
