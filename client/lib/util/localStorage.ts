import store from "store2";

export interface AppLocalData {
  user_id: string;
  Profile?: {
    first_name: string;
    last_name: string;
  };
  Settings?: unknown;
}

const getLocalStorage = <T = AppLocalData>(key = "data"): T | null => {
  if (typeof window === "undefined") return null;
  return store.get(key) ?? null;
};

export default getLocalStorage;
