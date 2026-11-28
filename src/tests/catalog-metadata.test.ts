import { describe, expect, it } from "@jest/globals";
import request from "supertest";
import app from "../app";
import { prisma } from "../config/database";

describe("Catálogos compartidos", () => {
  describe("GET /api/benefits", () => {
    it("debe devolver el catálogo de beneficios con su estructura pública", async () => {
      const response = await request(app).get("/api/benefits");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data)).toBe(true);

      for (const benefit of response.body.data) {
        expect(benefit).toEqual({
          id: expect.any(Number),
          code: expect.any(String),
          label: expect.any(String),
        });
      }

      const codes = response.body.data.map(
        (benefit: { code: string }) => benefit.code,
      );
      expect(new Set(codes).size).toBe(codes.length);
    });
  });

  describe("GET /api/tasting-notes", () => {
    it("debe devolver el catálogo de notas de cata con su estructura pública", async () => {
      const response = await request(app).get("/api/tasting-notes");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data)).toBe(true);

      for (const note of response.body.data) {
        expect(note).toEqual({
          id: expect.any(Number),
          code: expect.any(String),
          label: expect.any(String),
        });
      }

      const codes = response.body.data.map(
        (note: { code: string }) => note.code,
      );
      expect(new Set(codes).size).toBe(codes.length);
    });
  });

  describe("Preparaciones en las fichas", () => {
    it("debe incluir los campos de preparación en la ficha de un té y no devolver imageUrl", async () => {
      const tea = await prisma.tea.findFirst({
        select: { id: true },
        orderBy: { id: "asc" },
      });

      if (!tea) return;

      const response = await request(app).get(`/api/teas/${tea.id}`);

      expect(response.status).toBe(200);
      expect(response.body).not.toHaveProperty("imageUrl");
      expect(Array.isArray(response.body.preparations)).toBe(true);

      for (const preparation of response.body.preparations) {
        expect(preparation).toEqual(
          expect.objectContaining({
            id: expect.any(Number),
            name: expect.any(String),
            temperature: expect.any(String),
            time: expect.any(String),
            quantity: expect.any(String),
          }),
        );
        expect(
          preparation.waterVolumeMl === null ||
            typeof preparation.waterVolumeMl === "number",
        ).toBe(true);
      }
    });

    it("debe incluir los campos de preparación en la ficha de una infusión publicada y no devolver imageUrl", async () => {
      const infusion = await prisma.infusion.findFirst({
        where: { isPublished: true },
        select: { id: true },
        orderBy: { id: "asc" },
      });

      if (!infusion) return;

      const response = await request(app).get(`/api/infusions/${infusion.id}`);

      expect(response.status).toBe(200);
      expect(response.body).not.toHaveProperty("imageUrl");
      expect(Array.isArray(response.body.preparations)).toBe(true);

      for (const preparation of response.body.preparations) {
        expect(preparation).toEqual(
          expect.objectContaining({
            id: expect.any(Number),
            name: expect.any(String),
            method: expect.any(String),
            temperature: expect.any(String),
            time: expect.any(String),
            quantity: expect.any(String),
            waterVolumeMl: expect.any(Number),
          }),
        );
      }
    });
  });

  describe("ImageUrl en los listados públicos", () => {
    it("no debe devolver imageUrl en el listado de tés", async () => {
      const response = await request(app).get("/api/teas");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data)).toBe(true);

      for (const tea of response.body.data) {
        expect(tea).not.toHaveProperty("imageUrl");
      }
    });

    it("no debe devolver imageUrl en el listado de infusiones", async () => {
      const response = await request(app).get("/api/infusions");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body.data)).toBe(true);

      for (const infusion of response.body.data) {
        expect(infusion).not.toHaveProperty("imageUrl");
      }
    });
  });
});
