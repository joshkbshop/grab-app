const parseFilterValue = (value: unknown) => {
  if (typeof value !== "string") return null;
  const [, parsed] = value.split("|");
  return parsed ?? null;
};
export default parseFilterValue;
