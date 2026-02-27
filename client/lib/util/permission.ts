import store from "store2";

/**
 * Get user permissions from localStorage
 */
export const getUserPermissions = (): string[] => {
  const localData = store.get("data");
  const perms = localData?.Settings?.settings ?? [];

  if (!perms || perms.length === 0) return [];

  // If objects, extract `name`; if strings, keep as is
  if (typeof perms[0] === "string") return perms as string[];

  return perms.map((p: any) => p.name).filter(Boolean);
};
/**
 * Check if a specific permission exists in stored user permissions
 * @param permission - The permission string to check
 * @returns boolean
 */
export const hasPermission2 = (permission?: string): boolean => {
  if (!permission) return true;
  const userPermissions = getUserPermissions();
  return userPermissions.includes(permission);
};
