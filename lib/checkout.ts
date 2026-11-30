import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z
  .string()
  .regex(/^09\d{9}$/, "Phone number must start with 09 and contain 11 digits"),
  city: z.string().min(2, "City is required"),
  area: z.string().min(2, "Area is required"),
  address: z.string().min(5, "Address is required"),
  landmark: z.string().optional(),
  addressType: z.enum(["Home", "Office"]),
  paymentMethod: z.literal("cash-on-delivery"),
});