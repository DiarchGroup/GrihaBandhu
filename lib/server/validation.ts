import { z } from "zod";

export const boqPatchSchema = z.object({
  id: z.string().min(1),
  quantity: z.number().min(0),
});

export const designRevisionSchema = z.object({
  drawingType: z.string().min(1),
  details: z.string().min(3),
});

export const paymentIntentSchema = z.object({
  paymentMilestoneId: z.string().optional(),
  method: z.enum(["upi", "neft", "emi"]),
});

export const paymentConfirmSchema = z.object({
  paymentIntentId: z.string().min(1),
});

export const plannerPreferencesSchema = z.object({
  bhk: z.string().min(1),
  kitchen: z.string().min(1),
  specials: z.array(z.string()),
  features: z.array(z.string()),
  vastu: z.string().min(1),
  plotSize: z.string().optional(),
  budget: z.string().optional(),
});

export const plannerChatSchema = z.object({
  sessionId: z.string().optional(),
  message: z.string().min(1),
});

export const contactSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(6),
  email: z.string().email().optional().or(z.literal("")),
  city: z.string().optional(),
  helpType: z.string().min(1),
  message: z.string().optional(),
});

export const franchiseSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(6),
  city: z.string().optional(),
});
