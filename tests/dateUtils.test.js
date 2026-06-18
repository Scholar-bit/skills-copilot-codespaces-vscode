const {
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
} = require("../src/dateUtils");

describe("dateUtils", () => {
  describe("formatDate", () => {
    it("formats date as YYYY-MM-DD by default", () => {
      const d = new Date(2024, 0, 15);
      expect(formatDate(d)).toBe("2024-01-15");
    });
    it("formats date with custom format", () => {
      const d = new Date(2024, 5, 3, 14, 30, 5);
      expect(formatDate(d, "YYYY/MM/DD HH:mm:ss")).toBe("2024/06/03 14:30:05");
    });
    it("returns empty string for invalid date", () => {
      expect(formatDate(new Date("invalid"))).toBe("");
    });
    it("returns empty string for non-date input", () => {
      expect(formatDate("2024-01-01")).toBe("");
    });
  });

  describe("daysBetween", () => {
    it("calculates days between two dates", () => {
      const a = new Date(2024, 0, 1);
      const b = new Date(2024, 0, 11);
      expect(daysBetween(a, b)).toBe(10);
    });
    it("returns absolute difference regardless of order", () => {
      const a = new Date(2024, 0, 11);
      const b = new Date(2024, 0, 1);
      expect(daysBetween(a, b)).toBe(10);
    });
    it("returns NaN for non-date input", () => {
      expect(daysBetween("2024-01-01", "2024-01-11")).toBeNaN();
    });
  });

  describe("addDays", () => {
    it("adds positive days", () => {
      const d = new Date(2024, 0, 1);
      const result = addDays(d, 5);
      expect(result.getDate()).toBe(6);
    });
    it("subtracts days with negative value", () => {
      const d = new Date(2024, 0, 10);
      const result = addDays(d, -5);
      expect(result.getDate()).toBe(5);
    });
    it("returns null for non-date input", () => {
      expect(addDays("2024-01-01", 5)).toBeNull();
    });
  });

  describe("addMonths", () => {
    it("adds positive months", () => {
      const d = new Date(2024, 0, 15);
      const result = addMonths(d, 3);
      expect(result.getMonth()).toBe(3);
    });
    it("wraps year when adding months", () => {
      const d = new Date(2024, 10, 15);
      const result = addMonths(d, 3);
      expect(result.getFullYear()).toBe(2025);
      expect(result.getMonth()).toBe(1);
    });
    it("returns null for non-date input", () => {
      expect(addMonths("2024-01-01", 3)).toBeNull();
    });
  });

  describe("isWeekend", () => {
    it("returns true for Saturday", () => {
      // 2024-01-06 is a Saturday
      expect(isWeekend(new Date(2024, 0, 6))).toBe(true);
    });
    it("returns true for Sunday", () => {
      // 2024-01-07 is a Sunday
      expect(isWeekend(new Date(2024, 0, 7))).toBe(true);
    });
    it("returns false for weekdays", () => {
      // 2024-01-08 is a Monday
      expect(isWeekend(new Date(2024, 0, 8))).toBe(false);
    });
    it("returns false for non-date input", () => {
      expect(isWeekend("Saturday")).toBe(false);
    });
  });

  describe("isLeapYear", () => {
    it("returns true for divisible by 4 but not 100", () => {
      expect(isLeapYear(2024)).toBe(true);
    });
    it("returns false for divisible by 100 but not 400", () => {
      expect(isLeapYear(1900)).toBe(false);
    });
    it("returns true for divisible by 400", () => {
      expect(isLeapYear(2000)).toBe(true);
    });
    it("returns false for non-leap year", () => {
      expect(isLeapYear(2023)).toBe(false);
    });
    it("returns false for non-integer input", () => {
      expect(isLeapYear(2024.5)).toBe(false);
    });
    it("returns false for non-number input", () => {
      expect(isLeapYear("2024")).toBe(false);
    });
  });

  describe("getQuarter", () => {
    it("returns Q1 for January", () => {
      expect(getQuarter(new Date(2024, 0, 1))).toBe(1);
    });
    it("returns Q2 for April", () => {
      expect(getQuarter(new Date(2024, 3, 1))).toBe(2);
    });
    it("returns Q3 for July", () => {
      expect(getQuarter(new Date(2024, 6, 1))).toBe(3);
    });
    it("returns Q4 for October", () => {
      expect(getQuarter(new Date(2024, 9, 1))).toBe(4);
    });
    it("returns NaN for non-date input", () => {
      expect(getQuarter("2024-01-01")).toBeNaN();
    });
  });

  describe("startOfDay", () => {
    it("sets time to 00:00:00.000", () => {
      const d = new Date(2024, 5, 15, 14, 30, 45, 123);
      const result = startOfDay(d);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });
    it("returns null for non-date input", () => {
      expect(startOfDay("2024-01-01")).toBeNull();
    });
  });

  describe("endOfDay", () => {
    it("sets time to 23:59:59.999", () => {
      const d = new Date(2024, 5, 15, 10, 0, 0, 0);
      const result = endOfDay(d);
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
      expect(result.getSeconds()).toBe(59);
      expect(result.getMilliseconds()).toBe(999);
    });
    it("returns null for non-date input", () => {
      expect(endOfDay("2024-01-01")).toBeNull();
    });
  });

  describe("relativeTime", () => {
    it("returns 'just now' for recent dates", () => {
      const d = new Date();
      expect(relativeTime(d)).toBe("just now");
    });
    it("returns minutes ago", () => {
      const d = new Date(Date.now() - 5 * 60 * 1000);
      expect(relativeTime(d)).toBe("5 minutes ago");
    });
    it("returns hours ago", () => {
      const d = new Date(Date.now() - 3 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("3 hours ago");
    });
    it("returns days ago", () => {
      const d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("7 days ago");
    });
    it("returns months ago", () => {
      const d = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("2 months ago");
    });
    it("returns years ago (singular)", () => {
      const d = new Date(Date.now() - 400 * 24 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("1 year ago");
    });
    it("returns years ago (plural)", () => {
      const d = new Date(Date.now() - 800 * 24 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("2 years ago");
    });
    it("handles future dates", () => {
      const d = new Date(Date.now() + 5 * 60 * 1000);
      expect(relativeTime(d)).toContain("from now");
    });
    it("returns empty string for non-date input", () => {
      expect(relativeTime("yesterday")).toBe("");
    });
    it("handles singular minute", () => {
      const d = new Date(Date.now() - 1 * 60 * 1000);
      expect(relativeTime(d)).toBe("1 minute ago");
    });
    it("handles singular hour", () => {
      const d = new Date(Date.now() - 1 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("1 hour ago");
    });
    it("handles singular day", () => {
      const d = new Date(Date.now() - 1 * 24 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("1 day ago");
    });
    it("handles singular month", () => {
      const d = new Date(Date.now() - 35 * 24 * 60 * 60 * 1000);
      expect(relativeTime(d)).toBe("1 month ago");
    });
  });
});
