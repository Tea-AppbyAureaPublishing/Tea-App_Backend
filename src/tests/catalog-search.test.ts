import { describe, expect, it } from "@jest/globals";
import request from "supertest";
import app from "../app";
import { prisma } from "../config/database";

describe("GET /api/teas — búsqueda, filtros y ordenación", () => {
  it("debe encontrar un té aunque la búsqueda no incluya sus tildes", async () => {
    const tea = await prisma.tea.findFirst({
      select: { id: true, name: true },
      orderBy: { id: "asc" },
    });

    if (!tea) return;

    const withoutAccents = tea.name.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
    const response = await request(app)
      .get("/api/teas")
      .query({ search: withoutAccents });

    expect(response.status).toBe(200);
    expect(response.body.data.some((item: { id: number }) => item.id === tea.id)).toBe(true);
  });

  it("debe filtrar por el nombre del tipo de té sin distinguir tildes", async () => {
    const tea = await prisma.tea.findFirst({
      select: { id: true, teaType: { select: { name: true } } },
      orderBy: { id: "asc" },
    });

    if (!tea) return;

    const typeWithoutAccents = tea.teaType.name
      .normalize("NFD")
      .replace(/[\\u0300-\\u036f]/g, "");

    const response = await request(app)
      .get("/api/teas")
      .query({ types: typeWithoutAccents, limit: 50 });

    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
    expect(
      response.body.data.every(
        (item: { type: { name: string } }) =>
          item.type.name.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase() ===
          typeWithoutAccents.toLowerCase(),
      ),
    ).toBe(true);
  });

  it("debe aceptar orden ascendente y descendente", async () => {
    const [ascending, descending] = await Promise.all([
      request(app).get("/api/teas").query({ sort: "asc", limit: 50 }),
      request(app).get("/api/teas").query({ sort: "desc", limit: 50 }),
    ]);

    expect(ascending.status).toBe(200);
    expect(descending.status).toBe(200);
    const normalize = (value: string) =>
      value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();

    const ascendingNames = ascending.body.data.map((tea: { name: string }) => normalize(tea.name));
    const descendingNames = descending.body.data.map((tea: { name: string }) => normalize(tea.name));

    expect(ascendingNames).toEqual([...ascendingNames].sort((a, b) => a.localeCompare(b)));
    expect(descendingNames).toEqual([...descendingNames].sort((a, b) => b.localeCompare(a)));
  });

  it("debe rechazar un valor de ordenación no permitido", async () => {
    const response = await request(app).get("/api/teas").query({ sort: "random" });

    expect(response.status).toBe(400);
  });
});
