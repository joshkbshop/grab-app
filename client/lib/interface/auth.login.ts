import { Media } from "./media";

export interface Profile {
  profile_id: string;
  first_name: string;
  last_name: string;
  Media: Media;
}

export interface LoginData {
  user_id: string;
  email: string;
  password: string;
  Profile?: Profile;
  Role: {
    name: string;
    Permission: [];
  };
}

export interface Login {
  data: LoginData;
  token: string;
}

export interface ApiError {
  message: string;
}
