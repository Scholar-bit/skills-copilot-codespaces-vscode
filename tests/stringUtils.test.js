const {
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
} = require("../src/stringUtils");

describe("stringUtils", () => {
  describe("capitalize", () => {
    it("capitalizes the first letter", () => {
      expect(capitalize("hello")).toBe("Hello");
    });
    it("returns empty string for non-string input", () => {
      expect(capitalize(123)).toBe("");
    });
  });

  describe("camelCase", () => {
    it("converts dash-separated to camelCase", () => {
      expect(camelCase("hello-world")).toBe("helloWorld");
    });
    it("converts space-separated to camelCase", () => {
      expect(camelCase("hello world")).toBe("helloWorld");
    });
    it("returns empty string for non-string input", () => {
      expect(camelCase(null)).toBe("");
    });
  });

  describe("snakeCase", () => {
    it("converts camelCase to snake_case", () => {
      expect(snakeCase("helloWorld")).toBe("hello_world");
    });
    it("converts space-separated to snake_case", () => {
      expect(snakeCase("hello world")).toBe("hello_world");
    });
  });

  describe("kebabCase", () => {
    it("converts camelCase to kebab-case", () => {
      expect(kebabCase("helloWorld")).toBe("hello-world");
    });
  });

  describe("truncate", () => {
    it("truncates long strings", () => {
      expect(truncate("hello world foo bar", 10)).toBe("hello w...");
    });
    it("does not truncate short strings", () => {
      expect(truncate("hi", 10)).toBe("hi");
    });
  });

  describe("slugify", () => {
    it("creates a URL-friendly slug", () => {
      expect(slugify("Hello World!")).toBe("hello-world");
    });
  });

  describe("wordCount", () => {
    it("counts words", () => {
      expect(wordCount("hello world foo")).toBe(3);
    });
    it("returns 0 for empty string", () => {
      expect(wordCount("")).toBe(0);
    });
  });

  describe("reverse", () => {
    it("reverses a string", () => {
      expect(reverse("hello")).toBe("olleh");
    });
  });

  describe("isPalindrome", () => {
    it("detects palindromes", () => {
      expect(isPalindrome("racecar")).toBe(true);
    });
    it("detects non-palindromes", () => {
      expect(isPalindrome("hello")).toBe(false);
    });
  });

  describe("countOccurrences", () => {
    it("counts occurrences of a substring", () => {
      expect(countOccurrences("banana", "an")).toBe(2);
    });
    it("returns 0 for empty substring", () => {
      expect(countOccurrences("hello", "")).toBe(0);
    });
  });
});
