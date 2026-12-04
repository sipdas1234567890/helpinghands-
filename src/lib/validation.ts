import { z } from "zod";
import type { EnquiryType } from "@/types/cms";

export const ENQUIRY_TYPE_OPTIONS: Array<{
  value: EnquiryType;
  label: string;
  description: string;
}> = [
  {
    value: "glovecom-pilot",
    label: "GloveCom Pilot & Clinical Validation",
    description: "Hospital, rehabilitation centre, speech/hearing clinic or pilot evaluation.",
  },
  {
    value: "assistive-tech",
    label: "Assistive Technology & Accessibility Solutions",
    description: "Custom assistive builds, wearable aids, and accessibility collaborations.",
  },
  {
    value: "hackathon-startup",
    label: "Hackathon, Innovation & Startup Mentorship",
    description: "Hackathon prep, design thinking, MVP/BMC guidance, pitch readiness & E-Cells.",
  },
  {
    value: "edtech-training",
    label: "EdTech & Practical Technology Training",
    description: "Embedded systems, IoT, robotics, physical hardware kits & lab modules.",
  },
  {
    value: "programme-enquiry",
    label: "Programme Proposal (Schools & Colleges)",
    description: "Custom campus workshops, bootcamps, or multi-week institutional tracks.",
  },
  {
    value: "partnership",
    label: "Institutional Partnership / Collaboration",
    description: "Hospital, school, college, incubator, or CSR collaboration discussions.",
  },
  {
    value: "general",
    label: "General / Media / Careers / Other",
    description: "General enquiries, events, talent interest, or media communication.",
  },
];

const PHONE_REGEX = /^\+?[0-9\s\-()]{7,18}$/;

export const enquirySubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name cannot exceed 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email cannot exceed 160 characters."),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, "Please enter a valid phone or WhatsApp number (7-18 digits).")
    .refine((val) => {
      const digits = val.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }, "Phone number must contain between 10 and 15 digits."),
  organisation: z
    .string()
    .trim()
    .max(160, "Organisation name cannot exceed 160 characters.")
    .optional()
    .default(""),
  enquiryType: z.enum([
    "assistive-tech",
    "glovecom-pilot",
    "hackathon-startup",
    "edtech-training",
    "partnership",
    "programme-enquiry",
    "general",
  ]),
  message: z
    .string()
    .trim()
    .min(12, "Please share a few details about your enquiry (at least 12 characters).")
    .max(2500, "Message cannot exceed 2500 characters."),
  sourcePage: z.string().trim().max(120).optional().default("/contact"),
  websiteHoneypot: z.string().max(200).optional().default(""),
});

export type EnquirySubmissionInput = z.infer<typeof enquirySubmissionSchema>;

export function normalizeEnquiryTypeParam(raw?: string | null): EnquiryType {
  const validTypes = new Set<string>(ENQUIRY_TYPE_OPTIONS.map((o) => o.value));
  if (raw && validTypes.has(raw)) {
    return raw as EnquiryType;
  }
  return "general";
}
