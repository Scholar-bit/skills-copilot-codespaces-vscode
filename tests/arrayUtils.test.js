const {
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
} = require("../src/arrayUtils");

describe("arrayUtils", () => {
  describe("chunk", () => {
    it("splits array into chunks of given size", () => {
      expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });
    it("returns single chunk when size >= array length", () => {
      expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
    });
    it("returns empty array for non-array input", () => {
      expect(chunk("not an array", 2)).toEqual([]);
    });
    it("returns empty array for size < 1", () => {
      expect(chunk([1, 2, 3], 0)).toEqual([]);
    });
  });

  describe("unique", () => {
    it("removes duplicates", () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });
    it("handles array with no duplicates", () => {
      expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
    });
    it("returns empty array for non-array input", () => {
      expect(unique(null)).toEqual([]);
    });
  });

  describe("flatten", () => {
    it("flattens nested arrays", () => {
      expect(flatten([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]);
    });
    it("flattens to specified depth", () => {
      expect(flatten([1, [2, [3, [4]]]], 1)).toEqual([1, 2, [3, [4]]]);
    });
    it("returns empty array for non-array input", () => {
      expect(flatten("not array")).toEqual([]);
    });
  });

  describe("groupBy", () => {
    it("groups by function", () => {
      const result = groupBy([1, 2, 3, 4, 5], (n) => (n % 2 === 0 ? "even" : "odd"));
      expect(result).toEqual({ odd: [1, 3, 5], even: [2, 4] });
    });
    it("groups by property name", () => {
      const items = [
        { type: "a", val: 1 },
        { type: "b", val: 2 },
        { type: "a", val: 3 },
      ];
      const result = groupBy(items, "type");
      expect(result).toEqual({
        a: [
          { type: "a", val: 1 },
          { type: "a", val: 3 },
        ],
        b: [{ type: "b", val: 2 }],
      });
    });
    it("returns empty object for non-array input", () => {
      expect(groupBy(null, "key")).toEqual({});
    });
  });

  describe("intersection", () => {
    it("returns common elements", () => {
      expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    });
    it("returns empty array when no common elements", () => {
      expect(intersection([1, 2], [3, 4])).toEqual([]);
    });
    it("returns empty array for non-array input", () => {
      expect(intersection(null, [1])).toEqual([]);
      expect(intersection([1], null)).toEqual([]);
    });
  });

  describe("difference", () => {
    it("returns elements in first array not in second", () => {
      expect(difference([1, 2, 3], [2, 3, 4])).toEqual([1]);
    });
    it("returns full array when no overlap", () => {
      expect(difference([1, 2], [3, 4])).toEqual([1, 2]);
    });
    it("returns empty array for non-array input", () => {
      expect(difference(null, [1])).toEqual([]);
    });
  });

  describe("zip", () => {
    it("zips multiple arrays", () => {
      expect(zip([1, 2], ["a", "b"])).toEqual([
        [1, "a"],
        [2, "b"],
      ]);
    });
    it("pads shorter arrays with undefined", () => {
      expect(zip([1, 2, 3], ["a"])).toEqual([
        [1, "a"],
        [2, undefined],
        [3, undefined],
      ]);
    });
    it("returns empty array for no arguments", () => {
      expect(zip()).toEqual([]);
    });
    it("handles non-array arguments gracefully", () => {
      expect(zip([1, 2], "notarray")).toEqual([
        [1, undefined],
        [2, undefined],
      ]);
    });
  });

  describe("shuffle", () => {
    it("returns array of same length with same elements", () => {
      const input = [1, 2, 3, 4, 5];
      const result = shuffle(input);
      expect(result).toHaveLength(input.length);
      expect(result.sort()).toEqual(input.sort());
    });
    it("does not mutate original array", () => {
      const input = [1, 2, 3];
      shuffle(input);
      expect(input).toEqual([1, 2, 3]);
    });
    it("returns empty array for non-array input", () => {
      expect(shuffle(null)).toEqual([]);
    });
  });

  describe("compact", () => {
    it("removes falsy values", () => {
      expect(compact([0, 1, false, 2, "", 3, null, undefined])).toEqual([1, 2, 3]);
    });
    it("returns empty array for non-array input", () => {
      expect(compact(null)).toEqual([]);
    });
  });

  describe("range", () => {
    it("generates range with default step", () => {
      expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
    });
    it("generates range with custom step", () => {
      expect(range(0, 10, 3)).toEqual([0, 3, 6, 9]);
    });
    it("generates descending range with negative step", () => {
      expect(range(5, 0, -1)).toEqual([5, 4, 3, 2, 1]);
    });
    it("returns empty array for step of 0", () => {
      expect(range(0, 5, 0)).toEqual([]);
    });
  });
});
