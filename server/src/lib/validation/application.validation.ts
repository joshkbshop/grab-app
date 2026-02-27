import z from "zod";

export const ApplicationSchema = z.object({
  first_name: z.string().min(1, "First Name is required"),
  last_name: z.string().min(1, "Last Name is required"),
  email: z.string().min(1, "Email address is required"),
  address_line1: z.string().min(1, "Address Line 1 is required"),
  addres_line2: z.string().optional(),
  phone: z.string().min(1, "Phone number is required"),
  province: z.string().min(1, "Province is required"),
  gender: z.enum(["MALE", "FEMALE"]),
  zip_code: z.string().min(1, "Zip Code is required"),
  remakes: z.string().optional(),
  city: z.string().min(1, "City is required"),
  // status: z.enum(["PENDING", "REVIEWED", "APPROVED", "REJECTED"]),
  resume_url: z.string().optional(),
  resume_type: z.string().optional(),
});

export const UpdateApplicationStatus = z.object({
  id: z.string().min(1, "Application ID is rqeuired"),
  status: z.enum(["PENDING", "REVIEWED", "APPROVED", "REJECTED"]),
});

export const UpdateApplicationRemarks = z.object({
  id: z.string().min(1, "Application ID is rqeuired"),
  remarks: z.string().min(1, "Remarks is required"),
});
