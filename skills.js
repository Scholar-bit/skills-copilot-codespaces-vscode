/**
 * Skills exercise: Calculate numbers with proper error handling.
 * Demonstrates input validation, type checking, and error propagation.
 */

class CalculationError extends Error {
  constructor(message, { cause, operands } = {}) {
    super(message);
    this.name = "CalculationError";
    this.operands = operands;
    this.cause = cause;
  }
}

/**
 * Calculates the sum, product, and average of the given numbers.
 * @param {number[]} numbers - Array of numbers to calculate.
 * @returns {{ sum: number, product: number, average: number }}
 * @throws {CalculationError} When input is invalid or calculation fails.
 */
function calculateNumbers(numbers) {
  if (!Array.isArray(numbers)) {
    throw new CalculationError(
      `Expected an array, received ${typeof numbers}`,
      { operands: numbers }
    );
  }

  if (numbers.length === 0) {
    throw new CalculationError("Cannot calculate on an empty array", {
      operands: numbers,
    });
  }

  for (let i = 0; i < numbers.length; i++) {
    if (typeof numbers[i] !== "number" || Number.isNaN(numbers[i])) {
      throw new CalculationError(
        `Invalid element at index ${i}: expected a number, got ${typeof numbers[i]} (${numbers[i]})`,
        { operands: numbers }
      );
    }
  }

  const sum = numbers.reduce((acc, val) => {
    const result = acc + val;
    if (!Number.isFinite(result)) {
      throw new CalculationError("Overflow: sum exceeded safe number range", {
        operands: numbers,
      });
    }
    return result;
  }, 0);

  const product = numbers.reduce((acc, val) => {
    const result = acc * val;
    if (!Number.isFinite(result)) {
      throw new CalculationError(
        "Overflow: product exceeded safe number range",
        { operands: numbers }
      );
    }
    return result;
  }, 1);

  const average = sum / numbers.length;

  return { sum, product, average };
}

/**
 * Safely wraps calculateNumbers, returning a result object instead of throwing.
 * @param {number[]} numbers
 * @returns {{ success: boolean, data?: object, error?: CalculationError }}
 */
function safeCalculateNumbers(numbers) {
  try {
    const data = calculateNumbers(numbers);
    return { success: true, data };
  } catch (error) {
    if (error instanceof CalculationError) {
      return { success: false, error };
    }
    throw error;
  }
}

module.exports = { calculateNumbers, safeCalculateNumbers, CalculationError };
