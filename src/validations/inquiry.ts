import { z } from "zod";

const contactSubjects = [
  "Buy New ASIC Miner",
  "Buy Used ASIC Miner",
  "ASIC Miner Repair",
  "Mining Farm Consultation",
  "Bulk Purchase",
  "Sell ASIC Miner",
  "General Inquiry",
] as const;

export const createContactInquirySchema = z.object({
  firstName: z.string().trim().min(1, "Full name is required").max(80),
  lastName: z.string().trim().max(80).optional(),
  email: z.string().trim().email("Enter a valid email"),
  subjectLine: z.string().trim().min(1, "Subject is required").max(120),
  inquiryType: z.enum(contactSubjects),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(30),
  companyName: z.string().trim().max(120).optional(),
  /** Honeypot — must be empty */
  companyWebsite: z.string().max(0).optional(),
});

export const createProductInquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid work email"),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1").max(100_000),
  destination: z.string().trim().min(2, "Destination is required").max(200),
  message: z.string().trim().max(2000).optional(),
  productId: z.string().cuid().optional(),
  listingId: z.string().cuid().optional(),
  contextTitle: z.string().trim().max(200).optional(),
  companyWebsite: z.string().max(0).optional(),
});

export const updateInquiryStatusSchema = z.object({
  inquiryId: z.string().cuid(),
  status: z.enum(["PENDING", "CONTACTED", "CLOSED"]),
});

export const CONTACT_SUBJECTS = contactSubjects;
