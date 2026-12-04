import type { EnquiryType } from "@/types/cms";

const CONTEXT_MESSAGES: Record<EnquiryType, string> = {
  "glovecom-pilot":
    "Hello Helping Hands team, we would like to discuss a GloveCom clinical validation or institutional pilot engagement.",
  "assistive-tech":
    "Hello Helping Hands team, we are reaching out regarding Assistive Technology & Accessibility Solutions.",
  "hackathon-startup":
    "Hello Helping Hands team, we would like to connect regarding Hackathon, Innovation & Startup Development mentorship or workshops.",
  "edtech-training":
    "Hello Helping Hands team, we would like to enquire about EdTech & Practical Technology Training programmes.",
  "programme-enquiry":
    "Hello Helping Hands team, we would like to request a custom school or college programme proposal.",
  partnership:
    "Hello Helping Hands team, we are reaching out to explore an institutional partnership or collaboration.",
  general:
    "Hello Helping Hands team, I would like to connect regarding your work and offerings.",
};

export function sanitizeWhatsappDigits(rawNumber?: string): string {
  if (!rawNumber) return "";
  return rawNumber.replace(/\D/g, "");
}

export function buildWhatsappUrl(
  rawNumber: string | undefined,
  enquiryType: EnquiryType = "general",
  customNote?: string
): string | null {
  const digits = sanitizeWhatsappDigits(rawNumber);
  if (digits.length < 10) return null;
  const baseText = CONTEXT_MESSAGES[enquiryType] || CONTEXT_MESSAGES.general;
  const fullText = customNote ? `${baseText} (${customNote})` : baseText;
  return `https://wa.me/${digits}?text=${encodeURIComponent(fullText)}`;
}

export function getWhatsappContextPreview(enquiryType: EnquiryType = "general"): string {
  return CONTEXT_MESSAGES[enquiryType] || CONTEXT_MESSAGES.general;
}
