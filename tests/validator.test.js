const {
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
} = require("../src/validator");

describe("validator", () => {
  describe("isEmail", () => {
    it("validates correct email", () => {
      expect(isEmail("user@example.com")).toBe(true);
    });
    it("rejects email without @", () => {
      expect(isEmail("userexample.com")).toBe(false);
    });
    it("rejects email without domain", () => {
      expect(isEmail("user@")).toBe(false);
    });
    it("rejects email with spaces", () => {
      expect(isEmail("us er@example.com")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isEmail(123)).toBe(false);
    });
  });

  describe("isURL", () => {
    it("validates http URL", () => {
      expect(isURL("http://example.com")).toBe(true);
    });
    it("validates https URL", () => {
      expect(isURL("https://example.com/path?q=1")).toBe(true);
    });
    it("rejects ftp URL", () => {
      expect(isURL("ftp://example.com")).toBe(false);
    });
    it("rejects non-URL string", () => {
      expect(isURL("not a url")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isURL(123)).toBe(false);
    });
  });

  describe("isIPv4", () => {
    it("validates correct IPv4", () => {
      expect(isIPv4("192.168.1.1")).toBe(true);
    });
    it("validates 0.0.0.0", () => {
      expect(isIPv4("0.0.0.0")).toBe(true);
    });
    it("validates 255.255.255.255", () => {
      expect(isIPv4("255.255.255.255")).toBe(true);
    });
    it("rejects out of range octets", () => {
      expect(isIPv4("256.1.1.1")).toBe(false);
    });
    it("rejects leading zeros", () => {
      expect(isIPv4("01.01.01.01")).toBe(false);
    });
    it("rejects too few octets", () => {
      expect(isIPv4("192.168.1")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isIPv4(12345)).toBe(false);
    });
  });

  describe("isIPv6", () => {
    it("validates correct IPv6", () => {
      expect(isIPv6("2001:0db8:85a3:0000:0000:8a2e:0370:7334")).toBe(true);
    });
    it("rejects invalid IPv6", () => {
      expect(isIPv6("2001:0db8:85a3")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isIPv6(null)).toBe(false);
    });
  });

  describe("isPhoneNumber", () => {
    it("validates phone with country code", () => {
      expect(isPhoneNumber("+14155552671")).toBe(true);
    });
    it("validates phone with spaces and dashes", () => {
      expect(isPhoneNumber("+1 (415) 555-2671")).toBe(true);
    });
    it("rejects too short numbers", () => {
      expect(isPhoneNumber("12345")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isPhoneNumber(14155552671)).toBe(false);
    });
  });

  describe("isCreditCard", () => {
    it("validates a valid Visa number (Luhn-valid)", () => {
      expect(isCreditCard("4111111111111111")).toBe(true);
    });
    it("validates card with spaces", () => {
      expect(isCreditCard("4111 1111 1111 1111")).toBe(true);
    });
    it("validates card with dashes", () => {
      expect(isCreditCard("4111-1111-1111-1111")).toBe(true);
    });
    it("rejects invalid number", () => {
      expect(isCreditCard("1234567890123456")).toBe(false);
    });
    it("rejects too short number", () => {
      expect(isCreditCard("123")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isCreditCard(4111111111111111)).toBe(false);
    });
  });

  describe("luhnCheck", () => {
    it("returns true for valid Luhn number", () => {
      expect(luhnCheck("4111111111111111")).toBe(true);
    });
    it("returns false for invalid Luhn number", () => {
      expect(luhnCheck("1234567890123456")).toBe(false);
    });
  });

  describe("isHexColor", () => {
    it("validates 6-digit hex color", () => {
      expect(isHexColor("#ff5733")).toBe(true);
    });
    it("validates 3-digit hex color", () => {
      expect(isHexColor("#f00")).toBe(true);
    });
    it("rejects without hash", () => {
      expect(isHexColor("ff5733")).toBe(false);
    });
    it("rejects invalid hex characters", () => {
      expect(isHexColor("#gggggg")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isHexColor(null)).toBe(false);
    });
  });

  describe("isAlphanumeric", () => {
    it("validates alphanumeric string", () => {
      expect(isAlphanumeric("abc123")).toBe(true);
    });
    it("rejects string with spaces", () => {
      expect(isAlphanumeric("abc 123")).toBe(false);
    });
    it("rejects string with special chars", () => {
      expect(isAlphanumeric("abc!123")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isAlphanumeric(123)).toBe(false);
    });
  });

  describe("isStrongPassword", () => {
    it("validates a strong password", () => {
      expect(isStrongPassword("Str0ng!Pass")).toBe(true);
    });
    it("rejects password without uppercase", () => {
      expect(isStrongPassword("str0ng!pass")).toBe(false);
    });
    it("rejects password without lowercase", () => {
      expect(isStrongPassword("STR0NG!PASS")).toBe(false);
    });
    it("rejects password without digit", () => {
      expect(isStrongPassword("Strong!Pass")).toBe(false);
    });
    it("rejects password without special character", () => {
      expect(isStrongPassword("Str0ngPass1")).toBe(false);
    });
    it("rejects password shorter than 8 characters", () => {
      expect(isStrongPassword("S1!a")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isStrongPassword(123456789)).toBe(false);
    });
  });

  describe("isJSON", () => {
    it("validates valid JSON object", () => {
      expect(isJSON('{"key": "value"}')).toBe(true);
    });
    it("validates valid JSON array", () => {
      expect(isJSON("[1, 2, 3]")).toBe(true);
    });
    it("validates JSON primitives", () => {
      expect(isJSON('"hello"')).toBe(true);
      expect(isJSON("42")).toBe(true);
      expect(isJSON("true")).toBe(true);
      expect(isJSON("null")).toBe(true);
    });
    it("rejects invalid JSON", () => {
      expect(isJSON("{invalid}")).toBe(false);
    });
    it("returns false for non-string input", () => {
      expect(isJSON(123)).toBe(false);
    });
  });
});
