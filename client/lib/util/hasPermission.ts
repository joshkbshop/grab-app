const hasPermission = (perm: string | undefined, perms: string[]) => {
  if (!perm) return true;
  return perms.includes(perm);
};

export default hasPermission;
