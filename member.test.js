const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const {
  skillsMember,
  batchCreateMembers,
  validateMemberData,
  MemberError,
} = require("./member");

describe("validateMemberData", () => {
  test("throws for null input", () => {
    assert.throws(
      () => validateMemberData(null),
      (err) => err instanceof MemberError && err.code === "INVALID_INPUT"
    );
  });

  test("throws for missing required fields", () => {
    assert.throws(
      () => validateMemberData({ name: "Test" }),
      (err) => err instanceof MemberError && err.code === "MISSING_FIELDS"
    );
  });

  test("throws for empty name", () => {
    assert.throws(
      () => validateMemberData({ name: "", email: "test@example.com" }),
      (err) => err instanceof MemberError && err.code === "INVALID_NAME"
    );
  });

  test("throws for invalid email", () => {
    assert.throws(
      () => validateMemberData({ name: "Test", email: "not-an-email" }),
      (err) => err instanceof MemberError && err.code === "INVALID_EMAIL"
    );
  });

  test("does not throw for valid data", () => {
    assert.doesNotThrow(() =>
      validateMemberData({ name: "Test User", email: "user@example.com" })
    );
  });
});

describe("skillsMember", () => {
  test("creates a member with valid data", () => {
    const member = skillsMember({ name: "Alice", email: "alice@example.com" });
    assert.equal(member.name, "Alice");
    assert.equal(member.email, "alice@example.com");
    assert(member.id.startsWith("member_"));
    assert(member.createdAt);
  });

  test("trims name and lowercases email", () => {
    const member = skillsMember({
      name: "  Bob  ",
      email: "BOB@Example.COM",
    });
    assert.equal(member.name, "Bob");
    assert.equal(member.email, "bob@example.com");
  });

  test("propagates validation errors", () => {
    assert.throws(
      () => skillsMember({}),
      (err) => err instanceof MemberError
    );
  });
});

describe("batchCreateMembers", () => {
  test("processes valid and invalid entries separately", () => {
    const input = [
      { name: "Valid", email: "valid@test.com" },
      { name: "", email: "bad" },
      { name: "Also Valid", email: "also@test.com" },
    ];
    const result = batchCreateMembers(input);
    assert.equal(result.created.length, 2);
    assert.equal(result.errors.length, 1);
    assert.equal(result.errors[0].index, 1);
  });

  test("throws for non-array input", () => {
    assert.throws(
      () => batchCreateMembers("not-array"),
      (err) => err instanceof MemberError && err.code === "INVALID_INPUT"
    );
  });

  test("returns empty results for empty array", () => {
    const result = batchCreateMembers([]);
    assert.equal(result.created.length, 0);
    assert.equal(result.errors.length, 0);
  });

  test("re-throws non-MemberError from skillsMember", () => {
    // Use a getter for email that passes validation (first 2 accesses)
    // but throws a plain TypeError on the 3rd access inside skillsMember,
    // which is not a MemberError and should be re-thrown by batchCreateMembers.
    let emailAccess = 0;
    const item = {
      name: "Valid Name",
      get email() {
        emailAccess++;
        if (emailAccess <= 2) return "test@example.com";
        throw new TypeError("poisoned email access");
      },
    };

    assert.throws(
      () => batchCreateMembers([item]),
      (err) => err instanceof TypeError && err.message === "poisoned email access"
    );
  });
});
