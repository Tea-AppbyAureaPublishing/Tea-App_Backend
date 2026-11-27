import { afterAll, beforeAll, describe, expect, it } from "@jest/globals";
import request from "supertest";
import app from "../app";
import { prisma } from "../config/database";

const suffix = `${Date.now()}-${process.pid}`;

const testData = {
  teaTypeName: `Tipo test ${suffix}`,
  teaName: `Té test ${suffix}`,
  infusionName: `Infusión test ${suffix}`,
  benefitCode: `beneficio-test-${suffix}`,
  noteCode: `nota-test-${suffix}`,
};

let teaTypeId: number | undefined;
let teaId: number | undefined;
let infusionId: number | undefined;
let benefitId: number | undefined;
let tastingNoteId: number | undefined;

describe("Catálogos compartidos y preparaciones", () => {
  beforeAll(async () => {
    // Crear un tipo de té para poder crear el té de prueba.
    const teaType = await prisma.teaType.create({
      data: {
        name: testData.teaTypeName,
        description: "Tipo utilizado exclusivamente en tests.",
      },
    });

    teaTypeId = teaType.id;

    // Crear un beneficio para comprobar el catálogo.
    const benefit = await prisma.benefit.create({
      data: {
        code: testData.benefitCode,
        label: "Beneficio de prueba",
      },
    });

    benefitId = benefit.id;

    // Crear una nota de cata para comprobar el catálogo.
    const tastingNote = await prisma.tastingNote.create({
      data: {
        code: testData.noteCode,
        label: "Nota de prueba",
      },
    });

    tastingNoteId = tastingNote.id;

    // Crear un té con su preparación.
    const tea = await prisma.tea.create({
      data: {
        name: testData.teaName,
        description: "Té creado para las pruebas automatizadas.",
        teaTypeId: teaType.id,
        preparations: {
          create: [
            {
              name: "Preparación de prueba",
              temperature: "80 °C",
              time: "3 minutos",
              quantity: "2 gramos",
              waterVolumeMl: 250,
              isPrimary: true,
            },
          ],
        },
      },
    });

    teaId = tea.id;

    // Crear una infusión publicada con su preparación.
    const infusion = await prisma.infusion.create({
      data: {
        name: testData.infusionName,
        description: "Infusión creada para las pruebas automatizadas.",
        isPublished: true,
        preparations: {
          create: [
            {
              name: "Preparación de prueba",
              method: "Infusionar en agua caliente",
              temperature: "95 °C",
              time: "5 minutos",
              quantity: "2 gramos",
              waterVolumeMl: 250,
              isPrimary: true,
            },
          ],
        },
      },
    });

    infusionId = infusion.id;
  });

  afterAll(async () => {
    // Eliminar únicamente los registros creados por este archivo.
    if (teaId !== undefined) {
      await prisma.tea.delete({
        where: { id: teaId },
      });
    }

    if (infusionId !== undefined) {
      await prisma.infusion.delete({
        where: { id: infusionId },
      });
    }

    if (teaTypeId !== undefined) {
      await prisma.teaType.delete({
        where: { id: teaTypeId },
      });
    }

    if (benefitId !== undefined) {
      await prisma.benefit.delete({
        where: { id: benefitId },
      });
    }

    if (tastingNoteId !== undefined) {
      await prisma.tastingNote.delete({
        where: { id: tastingNoteId },
      });
    }

    await prisma.$disconnect();
  });

  describe("GET /api/benefits", () => {
    it("debe devolver el catálogo de beneficios con su estructura pública", async () => {
      const response = await request(app).get("/api/benefits");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);

      const benefit = response.body.data.find(
        (item: { code: string }) => item.code === testData.benefitCode,
      );

      expect(benefit).toEqual({
        id: benefitId,
        code: testData.benefitCode,
        label: "Beneficio de prueba",
      });

      const codes = response.body.data.map(
        (item: { code: string }) => item.code,
      );

      expect(new Set(codes).size).toBe(codes.length);
    });
  });

  describe("GET /api/tasting-notes", () => {
    it("debe devolver el catálogo de notas de cata con su estructura pública", async () => {
      const response = await request(app).get("/api/tasting-notes");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);

      const note = response.body.data.find(
        (item: { code: string }) => item.code === testData.noteCode,
      );

      expect(note).toEqual({
        id: tastingNoteId,
        code: testData.noteCode,
        label: "Nota de prueba",
      });

      const codes = response.body.data.map(
        (item: { code: string }) => item.code,
      );

      expect(new Set(codes).size).toBe(codes.length);
    });
  });

  describe("Preparaciones en las fichas", () => {
    it("debe incluir los campos de preparación en la ficha de un té", async () => {
      const response = await request(app).get(`/api/teas/${teaId}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.preparations)).toBe(true);
      expect(response.body.preparations.length).toBeGreaterThan(0);

      expect(response.body.preparations[0]).toEqual(
        expect.objectContaining({
          name: "Preparación de prueba",
          temperature: "80 °C",
          time: "3 minutos",
          quantity: "2 gramos",
          waterVolumeMl: 250,
        }),
      );
    });

    it("debe incluir los campos de preparación en la ficha de una infusión publicada", async () => {
      const response = await request(app).get(`/api/infusions/${infusionId}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.preparations)).toBe(true);
      expect(response.body.preparations.length).toBeGreaterThan(0);

      expect(response.body.preparations[0]).toEqual(
        expect.objectContaining({
          name: "Preparación de prueba",
          method: "Infusionar en agua caliente",
          temperature: "95 °C",
          time: "5 minutos",
          quantity: "2 gramos",
          waterVolumeMl: 250,
        }),
      );
    });
  });
});
