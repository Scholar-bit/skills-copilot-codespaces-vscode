/**
 * Array utility functions.
 */

function chunk(arr, size) {
  if (!Array.isArray(arr) || size < 1) return [];
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function unique(arr) {
  if (!Array.isArray(arr)) return [];
  return [...new Set(arr)];
}

function flatten(arr, depth = Infinity) {
  if (!Array.isArray(arr)) return [];
  return arr.flat(depth);
}

function groupBy(arr, keyFn) {
  if (!Array.isArray(arr)) return {};
  return arr.reduce((groups, item) => {
    const key = typeof keyFn === "function" ? keyFn(item) : item[keyFn];
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});
}

function intersection(arrA, arrB) {
  if (!Array.isArray(arrA) || !Array.isArray(arrB)) return [];
  const setB = new Set(arrB);
  return [...new Set(arrA)].filter((item) => setB.has(item));
}

function difference(arrA, arrB) {
  if (!Array.isArray(arrA) || !Array.isArray(arrB)) return [];
  const setB = new Set(arrB);
  return arrA.filter((item) => !setB.has(item));
}

function zip(...arrays) {
  if (arrays.length === 0) return [];
  const maxLen = Math.max(...arrays.map((a) => (Array.isArray(a) ? a.length : 0)));
  const result = [];
  for (let i = 0; i < maxLen; i++) {
    result.push(arrays.map((a) => (Array.isArray(a) ? a[i] : undefined)));
  }
  return result;
}

function shuffle(arr) {
  if (!Array.isArray(arr)) return [];
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function compact(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter(Boolean);
}

function range(start, end, step = 1) {
  if (step === 0) return [];
  const result = [];
  if (step > 0) {
    for (let i = start; i < end; i += step) {
      result.push(i);
    }
  } else {
    for (let i = start; i > end; i += step) {
      result.push(i);
    }
  }
  return result;
}

module.exports = {
  chunk,
  unique,
  flatten,
  groupBy,
  intersection,
  difference,
  zip,
  shuffle,
  compact,
  range,
};
