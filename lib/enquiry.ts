// Enquiry form options + validation. Shared by the form (client) and the
// API route (server), so both always agree. No imports: runs anywhere.

export const PROJECT_TYPES = [
  "Business website",
  "Landing page",
  "Portfolio website",
  "Restaurant or hospitality website",
  "Online store",
  "Website redesign",
  "Web application",
  "Booking or appointment system",
  "Internal tool or automation",
  "AI feature or integration",
  "Not sure yet",
] as const;

export const BUDGETS = [
  "Under R5,000",
  "R5,000 – R15,000",
  "R15,000 – R40,000",
  "R40,000+",
  "Not sure yet",
] as const;

export const TIMEFRAMES = [
  "As soon as possible",
  "Within a month",
  "1 – 3 months",
  "Flexible / just exploring",
] as const;

export type Enquiry = {
  name: string;
  business: string;
  email: string;
  whatsapp: string;
  projectType: string;
  budget: string;
  timeframe: string;
  description: string;
};

export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export function validateEnquiry(input: Record<string, unknown>): {
  data: Enquiry;
  errors: FieldErrors;
} {
  const data: Enquiry = {
    name: str(input.name, 100),
    business: str(input.business, 120),
    email: str(input.email, 254),
    whatsapp: str(input.whatsapp, 20),
    projectType: str(input.projectType, 60),
    budget: str(input.budget, 40),
    timeframe: str(input.timeframe, 40),
    description: str(input.description, 3000),
  };
  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.whatsapp && !PHONE.test(data.whatsapp))
    errors.whatsapp = "Use digits only, e.g. +27 82 123 4567.";
  if (!(PROJECT_TYPES as readonly string[]).includes(data.projectType))
    errors.projectType = "Choose the closest project type.";
  if (!(BUDGETS as readonly string[]).includes(data.budget))
    errors.budget = "Choose a budget range (\"Not sure yet\" is fine).";
  if (!(TIMEFRAMES as readonly string[]).includes(data.timeframe))
    errors.timeframe = "Choose a timeframe.";
  if (data.description.length < 20)
    errors.description = "Tell me a little more (at least 20 characters).";
  return { data, errors };
}

export function enquiryToText(e: Enquiry) {
  return [
    `Name: ${e.name}`,
    `Business: ${e.business || "-"}`,
    `Email: ${e.email}`,
    `WhatsApp: ${e.whatsapp || "-"}`,
    `Project type: ${e.projectType}`,
    `Budget: ${e.budget}`,
    `Timeframe: ${e.timeframe}`,
    "",
    e.description,
  ].join("\n");
}
