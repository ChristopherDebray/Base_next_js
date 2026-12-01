import { z } from "zod";

import { checkboxField } from "@/lib/utils/form-data";

export const PLANS = ["monthly", "yearly"] as const;
export const COUNTRIES = ["fr", "be", "ch"] as const;

export const subscriptionSchema = z.object({
  name: z.string().trim().min(1, "required"),
  email: z.email("email"),
  country: z.enum(COUNTRIES),
  plan: z.enum(PLANS),
  message: z.string(),
  newsletter: checkboxField,
  terms: checkboxField.refine(Boolean, "required"),
});
