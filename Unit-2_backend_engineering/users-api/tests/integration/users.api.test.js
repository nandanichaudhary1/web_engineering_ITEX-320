import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app.js";
import { createContainer } from "../../src/container.js";

describe("Users API integration tests", () => {
  let app;

  beforeEach(() => {
    const container = createContainer({
      hashPassword: async (password) => `fake-hash-${password}`,
    });

    app = createApp(container);
  });

  const validUser = {
    firstName: "Nandani",
    lastName: "Chaudhary",
    email: "nandani@example.com",
    password: "Secret@123",
    phone: "+977-9811111111",
    address: "Butwal, Nepal",
  };

  it("creates a user with status 201", async () => {
    const response = await request(app)
      .post("/api/v1/users")
      .send(validUser)
      .expect(201);

    expect(response.body.data.email).toBe(validUser.email);
    expect(response.body.data).not.toHaveProperty("passwordHash");
    expect(response.headers.location).toContain("/api/users/");
  });

  it("lists users without exposing password hashes", async () => {
    await request(app)
      .post("/api/v1/users")
      .send(validUser)
      .expect(201);

    const response = await request(app)
      .get("/api/v1/users")
      .expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0]).not.toHaveProperty("passwordHash");
  });

  it("rejects form data with status 415", async () => {
    await request(app)
      .post("/api/v1/users")
      .type("form")
      .send({ firstName: "Nandani" })
      .expect(415);
  });

  it("rejects an invalid UUID with status 400", async () => {
    await request(app)
      .get("/api/v1/users/not-a-uuid")
      .expect(400);
  });

  it("returns 404 for a valid UUID that does not exist", async () => {
    await request(app)
      .get("/api/v1/users/550e8400-e29b-41d4-a716-446655440000")
      .expect(404);
  });

  it("updates an existing user", async () => {
    const created = await request(app)
      .post("/api/v1/users")
      .send(validUser)
      .expect(201);

    const response = await request(app)
      .patch(`/api/v1/users/${created.body.data.id}`)
      .send({ phone: "+977-9800000000" })
      .expect(200);

    expect(response.body.data.phone).toBe("+977-9800000000");
  });

  it("deletes an existing user", async () => {
    const created = await request(app)
      .post("/api/v1/users")
      .send(validUser)
      .expect(201);

    const id = created.body.data.id;

    await request(app)
      .delete(`/api/v1/users/${id}`)
      .expect(204);

    await request(app)
      .get(`/api/v1/users/${id}`)
      .expect(404);
  });
});
