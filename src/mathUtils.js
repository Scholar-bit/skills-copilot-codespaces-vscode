/**
 * Math utility functions.
 */

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function mean(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return NaN;
  return arr.reduce((sum, v) => sum + v, 0) / arr.length;
}

function median(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return NaN;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

function standardDeviation(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return NaN;
  const avg = mean(arr);
  const squaredDiffs = arr.map((v) => Math.pow(v - avg, 2));
  return Math.sqrt(squaredDiffs.reduce((sum, v) => sum + v, 0) / arr.length);
}

function factorial(n) {
  if (typeof n !== "number" || n < 0 || !Number.isInteger(n)) return NaN;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function fibonacci(n) {
  if (typeof n !== "number" || n < 0 || !Number.isInteger(n)) return NaN;
  if (n === 0) return 0;
  if (n === 1) return 1;
  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = b;
    b = a + b;
    a = temp;
  }
  return b;
}

function isPrime(n) {
  if (typeof n !== "number" || n < 2 || !Number.isInteger(n)) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  if (typeof a !== "number" || typeof b !== "number") return NaN;
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a, b) {
  if (typeof a !== "number" || typeof b !== "number") return NaN;
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

function lerp(start, end, t) {
  return start + (end - start) * t;
}

module.exports = {
  clamp,
  mean,
  median,
  standardDeviation,
  factorial,
  fibonacci,
  isPrime,
  gcd,
  lcm,
  lerp,
};
