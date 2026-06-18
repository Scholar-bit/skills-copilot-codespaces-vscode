/**
 * Skills exercise: Member management with proper error handling.
 * Demonstrates async error handling, validation, and error propagation.
 */

class MemberError extends Error {
  constructor(message, { cause, code } = {}) {
    super(message);
    this.name = "MemberError";
    this.code = code;
    this.cause = cause;
  }
}

/**
 * Validates member data before processing.
 * @param {object} memberData - The member data to validate.
 * @throws {MemberError} When validation fails.
 */
function validateMemberData(memberData) {
  if (memberData === null || typeof memberData !== "object") {
    throw new MemberError("Member data must be a non-null object", {
      code: "INVALID_INPUT",
    });
  }

  const requiredFields = ["name", "email"];
  const missing = requiredFields.filter((field) => !(field in memberData));

  if (missing.length > 0) {
    throw new MemberError(
      `Missing required fields: ${missing.join(", ")}`,
      { code: "MISSING_FIELDS" }
    );
  }

  if (typeof memberData.name !== "string" || memberData.name.trim() === "") {
    throw new MemberError("Name must be a non-empty string", {
      code: "INVALID_NAME",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (
    typeof memberData.email !== "string" ||
    !emailPattern.test(memberData.email)
  ) {
    throw new MemberError(`Invalid email format: "${memberData.email}"`, {
      code: "INVALID_EMAIL",
    });
  }
}

/**
 * Creates a skills member from the provided data.
 * @param {object} memberData - The member data to process.
 * @returns {{ id: string, name: string, email: string, createdAt: string }}
 * @throws {MemberError} When creation fails.
 */
function skillsMember(memberData) {
  validateMemberData(memberData);

  const id = `member_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

  return {
    id,
    name: memberData.name.trim(),
    email: memberData.email.toLowerCase().trim(),
    createdAt: new Date().toISOString(),
  };
}

/**
 * Processes a batch of member registrations, collecting errors per item
 * rather than failing on the first invalid entry.
 * @param {object[]} membersData - Array of member data objects.
 * @returns {{ created: object[], errors: { index: number, error: MemberError }[] }}
 */
function batchCreateMembers(membersData) {
  if (!Array.isArray(membersData)) {
    throw new MemberError("Expected an array of member data objects", {
      code: "INVALID_INPUT",
    });
  }

  const created = [];
  const errors = [];

  for (let i = 0; i < membersData.length; i++) {
    try {
      const member = skillsMember(membersData[i]);
      created.push(member);
    } catch (error) {
      if (error instanceof MemberError) {
        errors.push({ index: i, error });
      } else {
        throw error;
      }
    }
  }

  return { created, errors };
}

module.exports = { skillsMember, batchCreateMembers, validateMemberData, MemberError };
