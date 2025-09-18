import { z } from "zod";

// Step 1: Client Type & Contact
export const step1Schema = z.object({
  client_type: z.enum(["individual", "entity", "other"]),
  client_type_other: z.string().optional(),
  full_name: z.string().min(1, "Full name is required"),
  email: z.string().email("Valid email is required"),
  cell: z.string().optional(),
  address: z.string().min(1, "Address is required"),
}).refine((data) => {
  if (data.client_type === "other" && !data.client_type_other?.trim()) {
    return false;
  }
  return true;
}, {
  message: "Please specify client type when 'Other' is selected",
  path: ["client_type_other"],
});

// Step 2: Identity & Residency
export const step2Schema = z.object({
  id_or_passport: z.string().min(1, "ID or passport number is required"),
  industry: z.string().min(1, "Industry is required"),
  occupation: z.string().min(1, "Occupation is required"),
  self_employed: z.boolean(),
  business_names: z.string().optional(),
  employer_name: z.string().optional(),
  employment_start: z.string().regex(/^\d{4}-\d{2}$/, "Format: YYYY-MM"),
  sa_citizen: z.boolean(),
  sa_resident: z.boolean().optional(),
  resident_country: z.string().optional(),
  dual_citizenship: z.boolean(),
  dual_countries: z.string().optional(),
}).refine((data) => {
  if (data.self_employed && !data.business_names?.trim()) {
    return false;
  }
  if (!data.self_employed && !data.employer_name?.trim()) {
    return false;
  }
  if (!data.sa_citizen && data.sa_resident === undefined) {
    return false;
  }
  if (!data.sa_citizen && !data.sa_resident && !data.resident_country?.trim()) {
    return false;
  }
  if (data.dual_citizenship && !data.dual_countries?.trim()) {
    return false;
  }
  return true;
}, {
  message: "Please complete all required fields",
});

// Step 3: Financial & Tax
export const step3Schema = z.object({
  tin: z.string().optional(),
  annual_income: z.number().min(0, "Annual income must be a positive number"),
  smoker: z.enum(["no", "cigarettes", "vape"]),
  education: z.string().min(1, "Education level is required"),
  marital_status: z.string().min(1, "Marital status is required"),
  pep: z.boolean(),
});

// Step 4: AML/KYC
export const step4Schema = z.object({
  source_of_funds: z.array(z.string()).min(1, "At least one source of funds is required"),
  source_of_funds_other: z.string().optional(),
  source_of_wealth: z.array(z.string()).min(1, "At least one source of wealth is required"),
  source_of_wealth_other: z.string().optional(),
  cross_border: z.boolean(),
  cross_border_countries: z.string().optional(),
  third_party: z.boolean(),
  third_party_details: z.string().optional(),
  future_transactions: z.boolean(),
  future_tx_details: z.string().optional(),
}).refine((data) => {
  if (data.source_of_funds.includes("Other") && !data.source_of_funds_other?.trim()) {
    return false;
  }
  if (data.source_of_wealth.includes("Other") && !data.source_of_wealth_other?.trim()) {
    return false;
  }
  if (data.cross_border && !data.cross_border_countries?.trim()) {
    return false;
  }
  if (data.third_party && !data.third_party_details?.trim()) {
    return false;
  }
  if (data.future_transactions && !data.future_tx_details?.trim()) {
    return false;
  }
  return true;
}, {
  message: "Please complete all conditional fields",
});

// Step 5: Risk Assessment
export const step5Schema = z.object({
  q1: z.number().min(1).max(5),
  q2: z.number().min(1).max(5),
  q3: z.number().min(1).max(5),
  q4: z.number().min(1).max(5),
  q5: z.number().min(1).max(5),
});

// Step 6: Consent
export const step6Schema = z.object({
  consent: z.boolean().refine(val => val === true, {
    message: "You must accept the POPIA consent"
  }),
  declare_funds: z.boolean().refine(val => val === true, {
    message: "You must declare the source of funds"
  }),
  honeypot: z.string().max(0, "Bot detected"), // Hidden field that must remain empty
});

// Combined form data schema (for form validation)
export const formDataSchema = z.object({
  // Step 1 fields
  client_type: z.enum(["individual", "entity", "other"]),
  client_type_other: z.string().optional(),
  full_name: z.string().min(1, "Full name is required"),
  email: z.string().email("Valid email is required"),
  cell: z.string().optional(),
  address: z.string().min(1, "Address is required"),

  // Step 2 fields
  id_or_passport: z.string().min(1, "ID or passport number is required"),
  industry: z.string().min(1, "Industry is required"),
  occupation: z.string().min(1, "Occupation is required"),
  self_employed: z.boolean(),
  business_names: z.string().optional(),
  employer_name: z.string().optional(),
  employment_start: z.string().regex(/^\d{4}-\d{2}$/, "Format: YYYY-MM"),
  sa_citizen: z.boolean(),
  sa_resident: z.boolean().optional(),
  resident_country: z.string().optional(),
  dual_citizenship: z.boolean(),
  dual_countries: z.string().optional(),

  // Step 3 fields
  tin: z.string().optional(),
  annual_income: z.number().min(0, "Annual income must be a positive number"),
  smoker: z.enum(["no", "cigarettes", "vape"]),
  education: z.string().min(1, "Education level is required"),
  marital_status: z.string().min(1, "Marital status is required"),
  pep: z.boolean(),

  // Step 4 fields
  source_of_funds: z.array(z.string()).min(1, "At least one source of funds is required"),
  source_of_funds_other: z.string().optional(),
  source_of_wealth: z.array(z.string()).min(1, "At least one source of wealth is required"),
  source_of_wealth_other: z.string().optional(),
  cross_border: z.boolean(),
  cross_border_countries: z.string().optional(),
  third_party: z.boolean(),
  third_party_details: z.string().optional(),
  future_transactions: z.boolean(),
  future_tx_details: z.string().optional(),

  // Step 5 fields
  q1: z.number().min(1).max(5),
  q2: z.number().min(1).max(5),
  q3: z.number().min(1).max(5),
  q4: z.number().min(1).max(5),
  q5: z.number().min(1).max(5),

  // Step 6 fields
  consent: z.boolean(),
  declare_funds: z.boolean(),
  honeypot: z.string().max(0, "Bot detected"),
});

// Combined schema for final submission
export const submissionSchema = formDataSchema.extend({
  ref: z.string().optional(),
  submitted_at: z.string(),
  risk_score: z.number(),
  risk_band: z.string(),
  user_agent: z.string().optional(),
  ip: z.string().optional(),
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;
export type Step4Data = z.infer<typeof step4Schema>;
export type Step5Data = z.infer<typeof step5Schema>;
export type Step6Data = z.infer<typeof step6Schema>;
export type FormData = z.infer<typeof formDataSchema>;
export type SubmissionData = z.infer<typeof submissionSchema>;

// Field options for selects/radios
export const fieldOptions = {
  clientType: [
    { value: "individual", label: "Individual" },
    { value: "entity", label: "Entity" },
    { value: "other", label: "Other" },
  ],
  smoker: [
    { value: "no", label: "No" },
    { value: "cigarettes", label: "Cigarettes" },
    { value: "vape", label: "Vape/E-cigarettes" },
  ],
  education: [
    { value: "primary", label: "Primary School" },
    { value: "secondary", label: "Secondary School" },
    { value: "matric", label: "Matric" },
    { value: "diploma", label: "Diploma" },
    { value: "degree", label: "Degree" },
    { value: "postgrad", label: "Post Graduate" },
  ],
  maritalStatus: [
    { value: "single", label: "Single" },
    { value: "married", label: "Married" },
    { value: "divorced", label: "Divorced" },
    { value: "widowed", label: "Widowed" },
    { value: "domestic_partnership", label: "Domestic Partnership" },
  ],
  sourceOfFunds: [
    "Personal savings",
    "Employment income",
    "Business income",
    "Investment returns",
    "Inheritance",
    "Gift",
    "Loan proceeds",
    "Other",
  ],
  sourceOfWealth: [
    "Employment income",
    "Business ownership",
    "Investment gains",
    "Inheritance",
    "Property ownership",
    "Other",
  ],
  industry: [
    "Agriculture",
    "Construction",
    "Education",
    "Finance",
    "Healthcare",
    "Manufacturing",
    "Professional Services",
    "Real Estate",
    "Retail",
    "Technology",
    "Tourism",
    "Transport",
    "Other",
  ],
};