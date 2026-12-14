import { describe, it, expect, vi } from "vitest";
import { requireJson } from "../../src/middleware/require-json.js";
import { validateIdParam } from "../../src/middleware/validate-id.js";

describe("requireJson middleware", () => {
  it("allows JSON requests", () => {
    const req = {
      method: "POST",
      is: vi.fn().mockReturnValue("application/json"),
    };

    const next = vi.fn();

    requireJson(req, {}, next);

    expect(next).toHaveBeenCalledWith();
  });

  it("rejects form requests with 415", () => {
    const req = {
      method: "POST",
      is: vi.fn().mockReturnValue(false),
    };

    const next = vi.fn();

    requireJson(req, {}, next);

    expect(next).toHaveBeenCalled();

    const error = next.mock.calls[0][0];

    expect(error.status).toBe(415);
    expect(error.title).toBe("Unsupported Media Type");
  });
});

describe("validateIdParam middleware", () => {
  it("accepts a valid UUID", () => {
    const req = {};
    const next = vi.fn();

    validateIdParam(
      req,
      {},
      next,
      "550e8400-e29b-41d4-a716-446655440000"
    );

    expect(next).toHaveBeenCalledWith();
  });

  it("rejects an invalid UUID with 400", () => {
    const req = {};
    const next = vi.fn();

    validateIdParam(req, {}, next, "invalid-id");

    const error = next.mock.calls[0][0];

    expect(error.status).toBe(400);
    expect(error.message).toBe("id must be a valid UUID");
  });
});
