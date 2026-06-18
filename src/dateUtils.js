/**
 * Date utility functions.
 */

function formatDate(date, format = "YYYY-MM-DD") {
  if (!(date instanceof Date) || isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return format
    .replace("YYYY", year)
    .replace("MM", month)
    .replace("DD", day)
    .replace("HH", hours)
    .replace("mm", minutes)
    .replace("ss", seconds);
}

function daysBetween(dateA, dateB) {
  if (!(dateA instanceof Date) || !(dateB instanceof Date)) return NaN;
  const msPerDay = 1000 * 60 * 60 * 24;
  const diffMs = Math.abs(dateB.getTime() - dateA.getTime());
  return Math.floor(diffMs / msPerDay);
}

function addDays(date, days) {
  if (!(date instanceof Date)) return null;
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function addMonths(date, months) {
  if (!(date instanceof Date)) return null;
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

function isWeekend(date) {
  if (!(date instanceof Date)) return false;
  const day = date.getDay();
  return day === 0 || day === 6;
}

function isLeapYear(year) {
  if (typeof year !== "number" || !Number.isInteger(year)) return false;
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getQuarter(date) {
  if (!(date instanceof Date)) return NaN;
  return Math.floor(date.getMonth() / 3) + 1;
}

function startOfDay(date) {
  if (!(date instanceof Date)) return null;
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function endOfDay(date) {
  if (!(date instanceof Date)) return null;
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
}

function relativeTime(date) {
  if (!(date instanceof Date)) return "";
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const absDiff = Math.abs(diffMs);
  const seconds = Math.floor(absDiff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  const suffix = diffMs >= 0 ? "ago" : "from now";

  if (seconds < 60) return `just now`;
  if (minutes < 60) return `${minutes} minute${minutes !== 1 ? "s" : ""} ${suffix}`;
  if (hours < 24) return `${hours} hour${hours !== 1 ? "s" : ""} ${suffix}`;
  if (days < 30) return `${days} day${days !== 1 ? "s" : ""} ${suffix}`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months !== 1 ? "s" : ""} ${suffix}`;
  const years = Math.floor(months / 12);
  return `${years} year${years !== 1 ? "s" : ""} ${suffix}`;
}

module.exports = {
  formatDate,
  daysBetween,
  addDays,
  addMonths,
  isWeekend,
  isLeapYear,
  getQuarter,
  startOfDay,
  endOfDay,
  relativeTime,
};
