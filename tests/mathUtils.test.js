const { clamp, mean, median } = require("../src/mathUtils");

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
  });

  describe("median", () => {
    it("calculates median for odd-length array", () => {
      expect(median([1, 3, 5])).toBe(3);
    });
    it("calculates median for even-length array", () => {
      expect(median([1, 2, 3, 4])).toBe(2.5);
    });
  });
});
