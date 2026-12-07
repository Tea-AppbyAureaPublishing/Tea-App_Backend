import { afterAll, beforeAll, describe, expect, it } from "@jest/globals";
import request from "supertest";
import app from "../app";
import { prisma } from "../config/database";

const testRun = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const testEmail = `favorites-${testRun}@example.com`;
const testPassword = "TestPassword123";

let authToken: string;
let userId = 0;
let teaId = 0;
let infusionId = 0;
let teaTypeId = 0;

const authenticated = () => ({
  Authorization: `Bearer ${authToken}`,
});

describe("Favoritos", () => {
  beforeAll(async () => {
    const registerResponse = await request(app).post("/api/auth/register").send({
      name: "Usuario favoritos",
      email: testEmail,
      password: testPassword,
    });

    expect(registerResponse.status).toBe(201);
    authToken = registerResponse.body.token;
    userId = registerResponse.body.user.id;

    const teaType = await prisma.teaType.create({
      data: { name: `Tipo test ${testRun}` },
    });
    teaTypeId = teaType.id;

    const tea = await prisma.tea.create({
      data: {
        name: `Té de prueba ${testRun}`,
        description: "Té utilizado exclusivamente en las pruebas de favoritos.",
        teaTypeId,
      },
    });
    teaId = tea.id;

    const infusion = await prisma.infusion.create({
      data: {
        name: `Infusión de prueba ${testRun}`,
        description:
          "Infusión utilizada exclusivamente en las pruebas de favoritos.",
      },
    });
    infusionId = infusion.id;
  });

  afterAll(async () => {
    // Se eliminan únicamente los registros creados por esta ejecución.
    if (userId) {
      await prisma.user.deleteMany({ where: { id: userId } });
    }
    if (teaId) {
      await prisma.tea.deleteMany({ where: { id: teaId } });
    }
    if (infusionId) {
      await prisma.infusion.deleteMany({ where: { id: infusionId } });
    }
    if (teaTypeId) {
      await prisma.teaType.deleteMany({ where: { id: teaTypeId } });
    }
    await prisma.$disconnect();
  });

  it("debe exigir autenticación para consultar favoritos", async () => {
    const response = await request(app).get("/api/favorites");

    expect(response.status).toBe(401);
  });

  it("debe devolver una lista vacía al usuario sin favoritos", async () => {
    const response = await request(app)
      .get("/api/favorites")
      .set(authenticated());

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: [] });
  });

  it("debe añadir un té a favoritos", async () => {
    const response = await request(app)
      .post("/api/favorites")
      .set(authenticated())
      .send({ type: "tea", itemId: teaId });

    expect(response.status).toBe(201);
    expect(response.body.data).toMatchObject({
      id: teaId,
      type: "tea",
      name: `Té de prueba ${testRun}`,
    });
  });

  it("no debe duplicar un favorito al repetir la petición", async () => {
    const response = await request(app)
      .post("/api/favorites")
      .set(authenticated())
      .send({ type: "tea", itemId: teaId });

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(teaId);

    const count = await prisma.teaFavorite.count({
      where: { userId, teaId },
    });
    expect(count).toBe(1);
  });

  it("debe añadir una infusión y devolver ambos tipos en una única lista", async () => {
    const addResponse = await request(app)
      .post("/api/favorites")
      .set(authenticated())
      .send({ type: "infusion", itemId: infusionId });

    expect(addResponse.status).toBe(201);

    const listResponse = await request(app)
      .get("/api/favorites")
      .set(authenticated());

    expect(listResponse.status).toBe(200);
    expect(listResponse.body.data).toHaveLength(2);
    expect(listResponse.body.data.map((item: { type: string }) => item.type))
      .toEqual(expect.arrayContaining(["tea", "infusion"]));
  });

  it("debe rechazar tipos de favorito no admitidos", async () => {
    const response = await request(app)
      .post("/api/favorites")
      .set(authenticated())
      .send({ type: "personalTea", itemId: teaId });

    expect(response.status).toBe(400);
  });

  it("debe devolver 404 si el elemento no existe", async () => {
    const response = await request(app)
      .post("/api/favorites")
      .set(authenticated())
      .send({ type: "tea", itemId: 999999999 });

    expect(response.status).toBe(404);
  });

  it("debe eliminar el favorito sin eliminar el té del catálogo", async () => {
    const response = await request(app)
      .delete(`/api/favorites/tea/${teaId}`)
      .set(authenticated());

    expect(response.status).toBe(200);
    expect(response.body.data.deleted).toBe(true);

    const tea = await prisma.tea.findUnique({ where: { id: teaId } });
    expect(tea).not.toBeNull();

    const favorite = await prisma.teaFavorite.findUnique({
      where: { userId_teaId: { userId, teaId } },
    });
    expect(favorite).toBeNull();
  });

  it("debe permitir eliminar un favorito que ya no existe", async () => {
    const response = await request(app)
      .delete(`/api/favorites/tea/${teaId}`)
      .set(authenticated());

    expect(response.status).toBe(200);
    expect(response.body.data.deleted).toBe(false);
  });

  it("debe rechazar identificadores no válidos", async () => {
    const response = await request(app)
      .delete("/api/favorites/infusion/no-es-un-id")
      .set(authenticated());

    expect(response.status).toBe(400);
  });
});
