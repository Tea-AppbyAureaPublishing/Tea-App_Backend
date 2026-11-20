import { afterAll, describe, expect, it } from "@jest/globals";
import request from "supertest";
import app from "../app";
import { prisma } from "../config/database";

const testRun = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const testEmail = `jest-${testRun}@example.com`;
const testPassword = "TestPassword123";
const testName = "Usuario de pruebas";

let authToken: string;

describe("Autenticación", () => {
  afterAll(async () => {
    // Eliminar exclusivamente el usuario creado por esta ejecución.
    await prisma.user.deleteMany({
      where: {
        email: testEmail,
      },
    });

    await prisma.$disconnect();
  });

  describe("POST /api/auth/register", () => {
    it("debe registrar un usuario correctamente", async () => {
      const response = await request(app).post("/api/auth/register").send({
        name: testName,
        email: testEmail,
        password: testPassword,
      });

      expect(response.status).toBe(201);
      expect(response.body.user).toMatchObject({
        name: testName,
        email: testEmail,
      });
      expect(response.body.user.passwordHash).toBeUndefined();
      expect(typeof response.body.token).toBe("string");
      expect(response.body.token.length).toBeGreaterThan(0);

      authToken = response.body.token;
    });

    it("no debe registrar un correo duplicado", async () => {
      const response = await request(app).post("/api/auth/register").send({
        name: testName,
        email: testEmail,
        password: testPassword,
      });

      expect(response.status).toBe(409);
      expect(response.body.message).toBe(
        "El correo electrónico ya está registrado",
      );
    });

    it("debe rechazar un correo inválido", async () => {
      const response = await request(app).post("/api/auth/register").send({
        name: testName,
        email: "correo-invalido",
        password: testPassword,
      });

      expect(response.status).toBe(400);
    });

    it("debe rechazar una contraseña demasiado corta", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: testName,
          email: `short-${testRun}@example.com`,
          password: "123",
        });

      expect(response.status).toBe(400);
    });
  });

  describe("POST /api/auth/login", () => {
    it("debe iniciar sesión correctamente", async () => {
      const response = await request(app).post("/api/auth/login").send({
        email: testEmail,
        password: testPassword,
      });

      expect(response.status).toBe(200);
      expect(response.body.user.email).toBe(testEmail);
      expect(response.body.user.passwordHash).toBeUndefined();
      expect(typeof response.body.token).toBe("string");
    });

    it("debe rechazar una contraseña incorrecta", async () => {
      const response = await request(app).post("/api/auth/login").send({
        email: testEmail,
        password: "WrongPassword123",
      });

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Credenciales inválidas");
    });

    it("debe rechazar un usuario inexistente", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: `missing-${testRun}@example.com`,
          password: testPassword,
        });

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Credenciales inválidas");
    });
  });

  describe("GET /api/users/me", () => {
    it("debe rechazar una petición sin token", async () => {
      const response = await request(app).get("/api/users/me");

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("No autorizado");
    });

    it("debe devolver el perfil con un token válido", async () => {
      const response = await request(app)
        .get("/api/users/me")
        .set("Authorization", `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        name: testName,
        email: testEmail,
      });
      expect(response.body.passwordHash).toBeUndefined();
    });

    it("debe rechazar un token inválido", async () => {
      const response = await request(app)
        .get("/api/users/me")
        .set("Authorization", "Bearer token-invalido");

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Token inválido");
    });
  });
});
