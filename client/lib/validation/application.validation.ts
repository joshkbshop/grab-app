import z from "zod";

export const ApplicationSchema = z.object({
  first_name: z.string().min(1, "First Name is required"),
  last_name: z.string().min(1, "Last Name is required"),
  email: z.string().min(1, "Email Address is required"),
  address_line1: z.string().min(1, "Address Line 1 is required"),
  address_line2: z.string().optional(),
  phone: z.string().min(1, "Phone number is required"),
  province: z.string().min(1, "Province is required"),
  gender: z.string(),
  zip_code: z.string().min(1, "Zip Code is required"),
  remarks: z.string().optional(),
  city: z.string().min(1, "City is required"),

  // ✅ FILES
  resume: z.instanceof(File).optional(),
  certificates: z.array(z.instanceof(File)).optional(),

  // optional metadata (backend-generated usually)
  resume_type: z.string().optional(),
});

export const ApplicationStatus = z.object({
  id: z.string(),
  status: z.string().min(1, "Application Status is required"),
});

export const ApplicationRemarks = z.object({
  id: z.string(),
  remarks: z.string().min(1, "Remarks is required"),
});
