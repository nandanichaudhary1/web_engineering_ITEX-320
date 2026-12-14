import { describe, it, expect, vi } from "vitest";
import { UsersController } from "../../src/controllers/users.controller.js";

describe("UsersController", () => {
  it("creates a user and returns status 201", async () => {
    const fakeService = {
      create: vi.fn().mockResolvedValue({
        id: "550e8400-e29b-41d4-a716-446655440000",
        firstName: "Nandani",
        email: "nandani@example.com",
      }),
    };

    const controller = new UsersController(fakeService);

    const req = {
      body: {
        firstName: "Nandani",
        email: "nandani@example.com",
      },
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      location: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    await controller.create(req, res);

    expect(fakeService.create).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.location).toHaveBeenCalledWith(
      "/api/users/550e8400-e29b-41d4-a716-446655440000"
    );
    expect(res.json).toHaveBeenCalled();
  });

  it("returns a user by ID", async () => {
    const fakeService = {
      findById: vi.fn().mockResolvedValue({
        id: "550e8400-e29b-41d4-a716-446655440000",
        firstName: "Nandani",
      }),
    };

    const controller = new UsersController(fakeService);

    const req = {
      params: {
        id: "550e8400-e29b-41d4-a716-446655440000",
      },
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    await controller.findById(req, res);

    expect(fakeService.findById).toHaveBeenCalledWith(req.params.id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      data: {
        id: "550e8400-e29b-41d4-a716-446655440000",
        firstName: "Nandani",
      },
    });
  });

  it("deletes a user and returns status 204", async () => {
    const fakeService = {
      delete: vi.fn().mockResolvedValue(undefined),
    };

    const controller = new UsersController(fakeService);

    const req = {
      params: {
        id: "550e8400-e29b-41d4-a716-446655440000",
      },
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      end: vi.fn(),
    };

    await controller.delete(req, res);

    expect(fakeService.delete).toHaveBeenCalledWith(req.params.id);
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.end).toHaveBeenCalled();
  });
});
