import { contactConfig } from "@/config/contact";

export function whatsappLink(message = "Hello NUOVO, I would like to discuss a project."): string {
  return `https://wa.me/${contactConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject = "Project inquiry — NUOVO", body = "Hello NUOVO,\n\nI would like to discuss a project."): string {
  return `mailto:${contactConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
