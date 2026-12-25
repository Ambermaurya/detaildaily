import { z } from "zod";

export const MAX_UPLOAD_FILES = 6;
export const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const quoteSubmissionSchema = z.object({
  // Step 1: Vehicle Details
  vehicleMake: z.string().trim().min(1, "Vehicle make is required").max(80),
  vehicleModel: z.string().trim().min(1, "Vehicle model is required").max(80),
  vehicleYear: z
    .string()
    .trim()
    .regex(/^(19|20)\d{2}$/, "Enter a valid 4-digit vehicle year"),
  vehicleType: z.string().trim().min(1, "Select a vehicle type").max(60),
  vehicleColour: z.string().trim().min(1, "Vehicle colour is required").max(50),

  // Step 2: Service Requirements
  requestedServiceSlug: z.string().trim().min(1, "Select a service"),
  requestedServiceName: z.string().trim().min(1, "Select a service"),
  serviceScope: z.enum(["Interior", "Exterior", "Both"]),
  vehicleCondition: z
    .string()
    .trim()
    .min(1, "Select current vehicle condition")
    .max(60),
  additionalRequirements: z.string().trim().max(1500).optional().default(""),

  // Step 3: Uploaded Image URLs (validated after upload or attached inline)
  uploadedImageUrls: z.array(z.string().url()).max(MAX_UPLOAD_FILES).default([]),

  // Step 4: Preferred Appointment (preference request only)
  preferredDate: z.string().trim().max(40).optional().default(""),
  preferredTime: z.string().trim().max(40).optional().default(""),
  appointmentNotes: z.string().trim().max(1000).optional().default(""),

  // Step 5: Customer Details
  customerName: z.string().trim().min(2, "Full name is required").max(120),
  customerEmail: z.string().trim().email("Enter a valid email address").max(160),
  customerPhone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(30),
  contactPreference: z.enum(["Email", "Phone", "WhatsApp", "Either"]),
  consentGiven: z
    .boolean()
    .refine((val) => val === true, {
      message: "Consent is required to process your enquiry",
    }),

  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0).optional().default(""),
});

export type QuoteSubmissionInput = z.infer<typeof quoteSubmissionSchema>;
