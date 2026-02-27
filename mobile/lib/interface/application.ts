export interface Application {
  application_id: string;
  first_name: string;
  last_name: string;
  email: string;
  status: string;
  gender: string;
  address_line1: string;
  address_line2: string;
  phone: string;
  city: string;
  remarks: string;
  zip_code: string;
  province: string;
  created_at: unknown;
  updated_at: unknown;
  resume_url: string;
  Media: [{ media_id: string; url: string; type: string }];
}

export interface ApplicationByID {
  success: true;
  data: Application;
}
