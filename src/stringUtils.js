/**
 * String utility functions.
 */

function capitalize(str) {
  if (typeof str !== "string") return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function camelCase(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/^[A-Z]/, (chr) => chr.toLowerCase());
}

function snakeCase(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[\s\-]+/g, "_")
    .toLowerCase();
}

function kebabCase(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

function truncate(str, maxLength, suffix = "...") {
  if (typeof str !== "string") return "";
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
}

function slugify(str) {
  if (typeof str !== "string") return "";
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function wordCount(str) {
  if (typeof str !== "string" || str.trim() === "") return 0;
  return str.trim().split(/\s+/).length;
}

function reverse(str) {
  if (typeof str !== "string") return "";
  return str.split("").reverse().join("");
}

function isPalindrome(str) {
  if (typeof str !== "string") return false;
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

function countOccurrences(str, substring) {
  if (typeof str !== "string" || typeof substring !== "string" || substring === "") return 0;
  let count = 0;
  let pos = 0;
  while ((pos = str.indexOf(substring, pos)) !== -1) {
    count++;
    pos += substring.length;
  }
  return count;
}

module.exports = {
  capitalize,
  camelCase,
  snakeCase,
  kebabCase,
  truncate,
  slugify,
  wordCount,
  reverse,
  isPalindrome,
  countOccurrences,
};
