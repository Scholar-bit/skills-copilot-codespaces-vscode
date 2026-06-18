const {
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
} = require("../src/mathUtils");

describe("mathUtils", () => {
  describe("clamp", () => {
    it("clamps value within range", () => {
      expect(clamp(5, 1, 10)).toBe(5);
      expect(clamp(-1, 0, 10)).toBe(0);
      expect(clamp(15, 0, 10)).toBe(10);
    });
  });

  describe("mean", () => {
    it("calculates the mean", () => {
      expect(mean([1, 2, 3, 4, 5])).toBe(3);
    });
    it("returns NaN for empty array", () => {
      expect(mean([])).toBeNaN();
    });
    it("returns NaN for non-array input", () => {
      expect(mean("hello")).toBeNaN();
    });
  });

  describe("median", () => {
    it("calculates median for odd-length array", () => {
      expect(median([1, 3, 5])).toBe(3);
    });
    it("calculates median for even-length array", () => {
      expect(median([1, 2, 3, 4])).toBe(2.5);
    });
    it("returns NaN for empty array", () => {
      expect(median([])).toBeNaN();
    });
  });

  describe("standardDeviation", () => {
    it("calculates standard deviation", () => {
      expect(standardDeviation([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(2.0, 1);
    });
    it("returns 0 for identical values", () => {
      expect(standardDeviation([5, 5, 5])).toBe(0);
    });
    it("returns NaN for empty array", () => {
      expect(standardDeviation([])).toBeNaN();
    });
    it("returns NaN for non-array input", () => {
      expect(standardDeviation(null)).toBeNaN();
    });
  });

  describe("factorial", () => {
    it("computes factorial of 0", () => {
      expect(factorial(0)).toBe(1);
    });
    it("computes factorial of 1", () => {
      expect(factorial(1)).toBe(1);
    });
    it("computes factorial of 5", () => {
      expect(factorial(5)).toBe(120);
    });
    it("computes factorial of 10", () => {
      expect(factorial(10)).toBe(3628800);
    });
    it("returns NaN for negative numbers", () => {
      expect(factorial(-1)).toBeNaN();
    });
    it("returns NaN for non-integers", () => {
      expect(factorial(3.5)).toBeNaN();
    });
    it("returns NaN for non-number input", () => {
      expect(factorial("5")).toBeNaN();
    });
  });

  describe("fibonacci", () => {
    it("returns 0 for n=0", () => {
      expect(fibonacci(0)).toBe(0);
    });
    it("returns 1 for n=1", () => {
      expect(fibonacci(1)).toBe(1);
    });
    it("returns correct value for n=10", () => {
      expect(fibonacci(10)).toBe(55);
    });
    it("returns NaN for negative numbers", () => {
      expect(fibonacci(-1)).toBeNaN();
    });
    it("returns NaN for non-integers", () => {
      expect(fibonacci(3.5)).toBeNaN();
    });
    it("returns NaN for non-number input", () => {
      expect(fibonacci("5")).toBeNaN();
    });
  });

  describe("isPrime", () => {
    it("returns true for 2", () => {
      expect(isPrime(2)).toBe(true);
    });
    it("returns true for 13", () => {
      expect(isPrime(13)).toBe(true);
    });
    it("returns false for 1", () => {
      expect(isPrime(1)).toBe(false);
    });
    it("returns false for 4", () => {
      expect(isPrime(4)).toBe(false);
    });
    it("returns false for even numbers > 2", () => {
      expect(isPrime(100)).toBe(false);
    });
    it("returns false for negative numbers", () => {
      expect(isPrime(-7)).toBe(false);
    });
    it("returns false for non-integers", () => {
      expect(isPrime(3.5)).toBe(false);
    });
    it("detects composite odd number divisible by 3", () => {
      expect(isPrime(9)).toBe(false);
    });
  });

  describe("gcd", () => {
    it("computes gcd of 12 and 8", () => {
      expect(gcd(12, 8)).toBe(4);
    });
    it("computes gcd of 7 and 13 (coprimes)", () => {
      expect(gcd(7, 13)).toBe(1);
    });
    it("handles negative numbers", () => {
      expect(gcd(-12, 8)).toBe(4);
    });
    it("returns NaN for non-number input", () => {
      expect(gcd("12", 8)).toBeNaN();
    });
  });

  describe("lcm", () => {
    it("computes lcm of 4 and 6", () => {
      expect(lcm(4, 6)).toBe(12);
    });
    it("returns 0 when one argument is 0", () => {
      expect(lcm(0, 5)).toBe(0);
    });
    it("returns NaN for non-number input", () => {
      expect(lcm("4", 6)).toBeNaN();
    });
  });

  describe("lerp", () => {
    it("returns start when t=0", () => {
      expect(lerp(0, 10, 0)).toBe(0);
    });
    it("returns end when t=1", () => {
      expect(lerp(0, 10, 1)).toBe(10);
    });
    it("returns midpoint when t=0.5", () => {
      expect(lerp(0, 10, 0.5)).toBe(5);
    });
    it("extrapolates beyond range", () => {
      expect(lerp(0, 10, 2)).toBe(20);
    });
  });
});
