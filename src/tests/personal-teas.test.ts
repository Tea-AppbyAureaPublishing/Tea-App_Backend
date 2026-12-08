import { afterAll, beforeAll, describe, expect, it } from "@jest/globals";
import request from "supertest";
import app from "../app";
import { prisma } from "../config/database";

const testRun = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const testPassword = "TestPassword123";

const firstEmail = `personal-tea-1-${testRun}@example.com`;
const secondEmail = `personal-tea-2-${testRun}@example.com`;

let firstToken: string;
let secondToken: string;
let firstUserId = 0;
let secondUserId = 0;
let benefitId = 0;
let tastingNoteId = 0;
let personalTeaId = 0;
let personalInfusionId = 0;

const auth = (token: string) => ({
  Authorization: `Bearer ${token}`,
});

const registerUser = async (email: string, name: string) => {
  const response = await request(app).post("/api/auth/register").send({
    name,
    email,
    password: testPassword,
  });

  expect(response.status).toBe(201);

  return {
    token: response.body.token as string,
    userId: response.body.user.id as number,
  };
};

describe("Registros personales", () => {
  beforeAll(async () => {
    const firstUser = await registerUser(firstEmail, "Usuario personal 1");
    firstToken = firstUser.token;
    firstUserId = firstUser.userId;

    const secondUser = await registerUser(secondEmail, "Usuario personal 2");
    secondToken = secondUser.token;
    secondUserId = secondUser.userId;

    const benefit = await prisma.benefit.create({
      data: {
        code: `benefit-test-${testRun}`,
        label: "Beneficio de prueba",
      },
    });
    benefitId = benefit.id;

    const tastingNote = await prisma.tastingNote.create({
      data: {
        code: `note-test-${testRun}`,
        label: "Nota de cata de prueba",
      },
    });
    tastingNoteId = tastingNote.id;
  });

  afterAll(async () => {
    // El borrado de usuarios elimina en cascada sus registros personales.
    if (firstUserId) {
      await prisma.user.deleteMany({ where: { id: firstUserId } });
    }

    if (secondUserId) {
      await prisma.user.deleteMany({ where: { id: secondUserId } });
    }

    if (benefitId) {
      await prisma.benefit.deleteMany({ where: { id: benefitId } });
    }

    if (tastingNoteId) {
      await prisma.tastingNote.deleteMany({
        where: { id: tastingNoteId },
      });
    }

    await prisma.$disconnect();
  });

  it("debe exigir autenticación para consultar registros personales", async () => {
    const response = await request(app).get("/api/personal-teas");

    expect(response.status).toBe(401);
  });

  it("debe devolver una lista vacía si el usuario no tiene registros", async () => {
    const response = await request(app)
      .get("/api/personal-teas")
      .set(auth(firstToken));

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([]);
  });

  it("debe crear un té personal con sus relaciones", async () => {
    const response = await request(app)
      .post("/api/personal-teas")
      .set(auth(firstToken))
      .send({
        name: `Té personal ${testRun}`,
        type: "TEA",
        description: "Té creado durante las pruebas",
        benefitIds: [benefitId],
        tastingNoteIds: [tastingNoteId],
        preparations: [
          {
            name: "Preparación principal",
            method: "Infusión",
            temperature: "90 °C",
            time: "3 minutos",
            quantity: "2 gramos",
            instructions: "Dejar reposar y servir",
          },
        ],
      });

    expect(response.status).toBe(201);
    expect(response.body.data).toMatchObject({
      name: `Té personal ${testRun}`,
      type: "TEA",
      userId: firstUserId,
    });

    expect(response.body.data.benefits).toHaveLength(1);
    expect(response.body.data.tastingNotes).toHaveLength(1);
    expect(response.body.data.preparations).toHaveLength(1);

    personalTeaId = response.body.data.id;
  });

  it("debe crear una infusión personal en la misma tabla", async () => {
    const response = await request(app)
      .post("/api/personal-teas")
      .set(auth(firstToken))
      .send({
        name: `Infusión personal ${testRun}`,
        type: "INFUSION",
        description: "Infusión creada durante las pruebas",
      });

    expect(response.status).toBe(201);
    expect(response.body.data.type).toBe("INFUSION");

    personalInfusionId = response.body.data.id;
  });

  it("debe rechazar tipos de registro no admitidos", async () => {
    const response = await request(app)
      .post("/api/personal-teas")
      .set(auth(firstToken))
      .send({
        name: "Registro incorrecto",
        type: "OTRO",
      });

    expect(response.status).toBe(400);
  });

  it("debe rechazar beneficios que no existen", async () => {
    const response = await request(app)
      .post("/api/personal-teas")
      .set(auth(firstToken))
      .send({
        name: "Registro con beneficio inexistente",
        type: "TEA",
        benefitIds: [999999999],
      });

    expect(response.status).toBe(400);
  });

  it("no debe duplicar el mismo nombre y tipo para un usuario", async () => {
    const response = await request(app)
      .post("/api/personal-teas")
      .set(auth(firstToken))
      .send({
        name: `Té personal ${testRun}`,
        type: "TEA",
      });

    expect(response.status).toBe(409);
  });

  it("debe listar los registros personales del usuario", async () => {
    const response = await request(app)
      .get("/api/personal-teas")
      .set(auth(firstToken));

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);

    expect(
      response.body.data.map((item: { type: string }) => item.type),
    ).toEqual(expect.arrayContaining(["TEA", "INFUSION"]));
  });

  it("debe consultar un registro propio por ID", async () => {
    const response = await request(app)
      .get(`/api/personal-teas/${personalTeaId}`)
      .set(auth(firstToken));

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(personalTeaId);
  });

  it("debe actualizar un registro y sustituir sus relaciones", async () => {
    const response = await request(app)
      .patch(`/api/personal-teas/${personalTeaId}`)
      .set(auth(firstToken))
      .send({
        description: "Descripción actualizada",
        benefitIds: [],
        tastingNoteIds: [],
        preparations: [],
      });

    expect(response.status).toBe(200);
    expect(response.body.data.description).toBe("Descripción actualizada");
    expect(response.body.data.benefits).toHaveLength(0);
    expect(response.body.data.tastingNotes).toHaveLength(0);
    expect(response.body.data.preparations).toHaveLength(0);
  });

  it("debe rechazar actualizaciones vacías", async () => {
    const response = await request(app)
      .patch(`/api/personal-teas/${personalTeaId}`)
      .set(auth(firstToken))
      .send({});

    expect(response.status).toBe(400);
  });

  it("no debe permitir consultar registros de otro usuario", async () => {
    const response = await request(app)
      .get(`/api/personal-teas/${personalTeaId}`)
      .set(auth(secondToken));

    expect(response.status).toBe(404);
  });

  it("no debe permitir modificar registros de otro usuario", async () => {
    const response = await request(app)
      .patch(`/api/personal-teas/${personalTeaId}`)
      .set(auth(secondToken))
      .send({ name: "Nombre modificado sin permiso" });

    expect(response.status).toBe(404);

    const original = await prisma.personalTea.findUnique({
      where: { id: personalTeaId },
    });

    expect(original?.name).toBe(`Té personal ${testRun}`);
  });

  it("no debe permitir eliminar registros de otro usuario", async () => {
    const response = await request(app)
      .delete(`/api/personal-teas/${personalTeaId}`)
      .set(auth(secondToken));

    expect(response.status).toBe(404);

    const original = await prisma.personalTea.findUnique({
      where: { id: personalTeaId },
    });

    expect(original).not.toBeNull();
  });

  it("debe rechazar identificadores no válidos", async () => {
    const response = await request(app)
      .get("/api/personal-teas/no-es-un-id")
      .set(auth(firstToken));

    expect(response.status).toBe(400);
  });

  it("debe eliminar un registro personal propio", async () => {
    const response = await request(app)
      .delete(`/api/personal-teas/${personalInfusionId}`)
      .set(auth(firstToken));

    expect(response.status).toBe(200);
    expect(response.body.data.deleted).toBe(true);

    const deleted = await prisma.personalTea.findUnique({
      where: { id: personalInfusionId },
    });

    expect(deleted).toBeNull();
  });
});
