const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateNumbers,
  safeCalculateNumbers,
  CalculationError,
} = require("./skills");

describe("calculateNumbers", () => {
  test("returns correct results for valid input", () => {
    const result = calculateNumbers([1, 2, 3, 4, 5]);
    assert.equal(result.sum, 15);
    assert.equal(result.product, 120);
    assert.equal(result.average, 3);
  });

  test("throws CalculationError for non-array input", () => {
    assert.throws(
      () => calculateNumbers("not an array"),
      (err) => err instanceof CalculationError && err.message.includes("Expected an array")
    );
  });

  test("throws CalculationError for empty array", () => {
    assert.throws(
      () => calculateNumbers([]),
      (err) => err instanceof CalculationError && err.message.includes("empty array")
    );
  });

  test("throws CalculationError for NaN in array", () => {
    assert.throws(
      () => calculateNumbers([1, NaN, 3]),
      (err) => err instanceof CalculationError && err.message.includes("index 1")
    );
  });

  test("throws CalculationError for non-number elements", () => {
    assert.throws(
      () => calculateNumbers([1, "two", 3]),
      (err) => err instanceof CalculationError && err.message.includes("index 1")
    );
  });

  test("throws CalculationError on sum overflow", () => {
    assert.throws(
      () => calculateNumbers([Number.MAX_VALUE, Number.MAX_VALUE]),
      (err) => err instanceof CalculationError && err.message.includes("Overflow")
    );
  });

  test("throws CalculationError on product overflow", () => {
    assert.throws(
      () => calculateNumbers([Number.MAX_VALUE, 2]),
      (err) => {
        assert(err instanceof CalculationError);
        assert(err.message.includes("product"));
        return true;
      }
    );
  });
});

describe("safeCalculateNumbers", () => {
  test("returns success result for valid input", () => {
    const result = safeCalculateNumbers([2, 4, 6]);
    assert.equal(result.success, true);
    assert.equal(result.data.sum, 12);
  });

  test("returns error result for invalid input without throwing", () => {
    const result = safeCalculateNumbers("bad");
    assert.equal(result.success, false);
    assert(result.error instanceof CalculationError);
  });

  test("re-throws non-CalculationError", () => {
    // Create an array-like with a poisoned reduce to trigger a plain TypeError
    // inside calculateNumbers after the Array.isArray check passes
    const arr = [1, 2];
    arr.reduce = () => { throw new TypeError("unexpected"); };
    assert.throws(
      () => safeCalculateNumbers(arr),
      (err) => err instanceof TypeError && err.message === "unexpected"
    );
  });
});
