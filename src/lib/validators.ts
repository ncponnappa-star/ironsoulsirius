import { z } from 'zod';

// Indian phone number validation (10 digits, optionally with +91 prefix)
const phoneRegex = /^(\+91)?[6-9]\d{9}$/;

export const customerSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, { message: "Invalid phone number. Use 10 digits starting with 6-9, optionally with +91" }),
  date_of_birth: z.string().optional().nullable(),
  address: z
    .string()
    .trim()
    .max(500, { message: "Address must be less than 500 characters" })
    .optional()
    .nullable(),
  city: z
    .string()
    .trim()
    .max(100, { message: "City must be less than 100 characters" })
    .optional()
    .nullable(),
  state: z
    .string()
    .trim()
    .max(100, { message: "State must be less than 100 characters" })
    .optional()
    .nullable(),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, { message: "Pincode must be 6 digits" })
    .optional()
    .nullable()
    .or(z.literal('')),
  notes: z
    .string()
    .trim()
    .max(1000, { message: "Notes must be less than 1000 characters" })
    .optional()
    .nullable(),
});

export type CustomerFormData = z.infer<typeof customerSchema>;

// Helper to format phone for display
export const formatPhoneDisplay = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
};

// Helper to normalize phone for storage
export const normalizePhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91${cleaned}`;
  }
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+${cleaned}`;
  }
  return phone;
};
