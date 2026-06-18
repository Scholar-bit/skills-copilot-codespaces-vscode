/**
 * Validation utility functions.
 */

function isEmail(str) {
  if (typeof str !== "string") return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(str);
}

function isURL(str) {
  if (typeof str !== "string") return false;
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isIPv4(str) {
  if (typeof str !== "string") return false;
  const parts = str.split(".");
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    const num = Number(part);
    return Number.isInteger(num) && num >= 0 && num <= 255 && String(num) === part;
  });
}

function isIPv6(str) {
  if (typeof str !== "string") return false;
  const ipv6Regex = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
  return ipv6Regex.test(str);
}

function isPhoneNumber(str) {
  if (typeof str !== "string") return false;
  const phoneRegex = /^\+?[1-9]\d{6,14}$/;
  return phoneRegex.test(str.replace(/[\s()-]/g, ""));
}

function isCreditCard(str) {
  if (typeof str !== "string") return false;
  const cleaned = str.replace(/[\s-]/g, "");
  if (!/^\d{13,19}$/.test(cleaned)) return false;
  return luhnCheck(cleaned);
}

function luhnCheck(numStr) {
  let sum = 0;
  let alternate = false;
  for (let i = numStr.length - 1; i >= 0; i--) {
    let n = parseInt(numStr[i], 10);
    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alternate = !alternate;
  }
  return sum % 10 === 0;
}

function isHexColor(str) {
  if (typeof str !== "string") return false;
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(str);
}

function isAlphanumeric(str) {
  if (typeof str !== "string") return false;
  return /^[a-zA-Z0-9]+$/.test(str);
}

function isStrongPassword(str) {
  if (typeof str !== "string") return false;
  if (str.length < 8) return false;
  const hasUppercase = /[A-Z]/.test(str);
  const hasLowercase = /[a-z]/.test(str);
  const hasDigit = /\d/.test(str);
  const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(str);
  return hasUppercase && hasLowercase && hasDigit && hasSpecial;
}

function isJSON(str) {
  if (typeof str !== "string") return false;
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

module.exports = {
  isEmail,
  isURL,
  isIPv4,
  isIPv6,
  isPhoneNumber,
  isCreditCard,
  luhnCheck,
  isHexColor,
  isAlphanumeric,
  isStrongPassword,
  isJSON,
};
