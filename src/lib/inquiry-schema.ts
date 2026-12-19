import { z } from "zod";
import { contactServices } from "@/config/contact";

const singleLine = (max: number) => z.string().trim().max(max).regex(/^[^\r\n]*$/, "Please use a single line.");

export const inquirySchema = z.object({
  name: singleLine(100).min(2, "Please enter your name."),
  email: z.string().trim().max(254).email("Please enter a valid email address."),
  phone: singleLine(32).refine(value => value === "" || (/^[+()0-9\s-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 16), "Please enter a valid phone number."),
  service: z.enum(contactServices),
  location: singleLine(120),
  project: singleLine(120),
  message: z.string().trim().min(10, "Please tell us a little about your project.").max(1500, "Please keep your message under 1,500 characters."),
  website: z.string().max(200),
});

export type Inquiry = z.infer<typeof inquirySchema>;
