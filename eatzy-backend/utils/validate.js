export const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;

// Treat the user's text as plain text inside a MongoDB $regex
export const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Whole number inside [min, max]; anything unusable becomes the fallback
export const clampInt = (value, { min, max = Infinity, fallback }) => {
  const number = Number.parseInt(value, 10);
  if (Number.isNaN(number)) return fallback;
  return Math.min(Math.max(number, min), max);
};
