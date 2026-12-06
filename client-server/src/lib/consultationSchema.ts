import * as z from "zod";

export const consultationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Please provide your full legal name" })
    .max(80),
  phone: z
    .string()
    .trim()
    .min(10, { message: "Please provide a valid 10-digit mobile number" })
    .regex(/^[0-9+\s-]{10,15}$/, { message: "Invalid phone format" }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address" })
    .max(150),
  matterType: z
    .string()
    .trim()
    .min(1, { message: "Please select the legal matter category" })
    .max(120),
  consultationMode: z
    .string()
    .trim()
    .min(1, { message: "Please select your preferred consultation mode" })
    .max(80),
  timeSlot: z
    .string()
    .trim()
    .min(1, { message: "Please choose a preferred consultation time window" })
    .max(80),
  preferredDate: z.string().trim().max(40).optional(),
  message: z
    .string()
    .trim()
    .min(15, { message: "Please briefly describe your legal inquiry (min 15 characters)" })
    .max(2000),
  website_honeypot: z.string().max(100).optional(),
});

export type ConsultationFormData = z.infer<typeof consultationSchema>;
