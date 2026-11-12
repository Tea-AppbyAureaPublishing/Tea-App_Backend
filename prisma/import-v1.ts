import { readFile } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SqlValue = string | number | null;
type SqlRow = Record<string, SqlValue>;

function parseSqlValue(raw: string): SqlValue {
  const value = raw.trim();
  if (value.toUpperCase() === "NULL") return null;
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'").replace(/\\'/g, "'");
  }
  throw new Error(`Valor SQL no reconocido: ${value}`);
}

function splitSqlValues(input: string): SqlValue[][] {
  const rows: SqlValue[][] = [];
  let currentRow: SqlValue[] = [];
  let token = "";
  let inString = false;
  let depth = 0;

  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    const next = input[i + 1];

    if (char === "'" && inString && next === "'") {
      token += "''";
      i++;
      continue;
    }
    if (char === "'" && (i === 0 || input[i - 1] !== "\\")) {
      inString = !inString;
      token += char;
      continue;
    }
    if (!inString && char === "(") {
      if (depth === 0) {
        currentRow = [];
        token = "";
      } else {
        token += char;
      }
      depth++;
      continue;
    }
    if (!inString && char === ")") {
      depth--;
      if (depth === 0) {
        currentRow.push(parseSqlValue(token));
        rows.push(currentRow);
        token = "";
      } else {
        token += char;
      }
      continue;
    }
    if (!inString && depth === 1 && char === ",") {
      currentRow.push(parseSqlValue(token));
      token = "";
      continue;
    }
    if (depth > 0) token += char;
  }

  if (inString || depth !== 0)
    throw new Error("El SQL contiene una cadena o tupla sin cerrar.");
  return rows;
}

function getInsertRows(sql: string, table: string): SqlRow[] {
  const regex = new RegExp(
    `INSERT\\s+INTO\\s+${table}\\s*\\(([^)]+)\\)\\s*VALUES\\s*([\\s\\S]*?);`,
    "gi",
  );
  const result: SqlRow[] = [];
  let match: RegExpExecArray | null;

  while ((match = regex.exec(sql)) !== null) {
    const columns = match[1]
      .split(",")
      .map((column) => column.trim().replace(/[`"']/g, ""));
    for (const values of splitSqlValues(match[2])) {
      if (values.length !== columns.length) {
        throw new Error(
          `Número de columnas incorrecto en INSERT INTO ${table}.`,
        );
      }
      result.push(
        Object.fromEntries(
          columns.map((column, index) => [column, values[index]]),
        ),
      );
    }
  }
  return result;
}

function getSelectRelations(
  sql: string,
  table: "tea_symptoms" | "tea_flavors",
) {
  const sectionRegex = new RegExp(
    `INSERT\\s+INTO\\s+${table}\\s*\\([\\s\\S]*?;`,
    "gi",
  );
  const sections = sql.match(sectionRegex) ?? [];
  const relations: Array<{ teaName: string; keys: string[] }> = [];

  for (const section of sections) {
    const relationRegex =
      /\(t\.name\s*=\s*'((?:''|[^'])*)'\s+AND\s+[sf]\.key_name\s+IN\s*\(([^)]+)\)\)/gi;
    let match: RegExpExecArray | null;
    while ((match = relationRegex.exec(section)) !== null) {
      const keys = [...match[2].matchAll(/'((?:''|[^'])*)'/g)].map((item) =>
        item[1].replace(/''/g, "'"),
      );
      relations.push({ teaName: match[1].replace(/''/g, "'"), keys });
    }
  }
  return relations;
}

async function main() {
  const sql = await readFile("prisma/source/te-ologia-v1.sql", "utf8");

  const types = getInsertRows(sql, "tea_types");
  const symptoms = getInsertRows(sql, "symptoms");
  const flavors = getInsertRows(sql, "flavors");
  const teas = getInsertRows(sql, "teas");
  const preparations = getInsertRows(sql, "preparations");
  const tools = getInsertRows(sql, "tools");
  const symptomRelations = getSelectRelations(sql, "tea_symptoms");
  const flavorRelations = getSelectRelations(sql, "tea_flavors");

  const symptomRelationCount = symptomRelations.reduce(
    (total, relation) => total + relation.keys.length,
    0,
  );
  const flavorRelationCount = flavorRelations.reduce(
    (total, relation) => total + relation.keys.length,
    0,
  );

  const sourceCounts = {
    tipos: types.length,
    tes: teas.length,
    beneficios: symptoms.length,
    notasDeCata: flavors.length,
    preparaciones: preparations.length,
    utensilios: tools.length,
    relacionesBeneficios: symptomRelationCount,
    relacionesNotas: flavorRelationCount,
  };

  const expectedCounts = {
    tipos: 7,
    tes: 32,
    beneficios: 11,
    notasDeCata: 10,
    preparaciones: 36,
    utensilios: 4,
    relacionesBeneficios: 170,
    relacionesNotas: 103,
  };

  const invalidCounts = Object.entries(expectedCounts).filter(
    ([key, expected]) =>
      sourceCounts[key as keyof typeof sourceCounts] !== expected,
  );

  if (invalidCounts.length > 0) {
    console.error("Recuento encontrado en el SQL:", sourceCounts);
    throw new Error(
      `El SQL no coincide con Te-Ologia V1. Revisa estos recuentos: ${invalidCounts
        .map(
          ([key, expected]) =>
            `${key}: esperado ${expected}, encontrado ${sourceCounts[key as keyof typeof sourceCounts]}`,
        )
        .join("; ")}. No se ha importado nada.`,
    );
  }

  const currentCounts = await prisma.$transaction([
    prisma.teaType.count(),
    prisma.tea.count(),
    prisma.benefit.count(),
    prisma.tastingNote.count(),
    prisma.preparation.count(),
    prisma.preparationTool.count(),
    prisma.teaBenefit.count(),
    prisma.teaTastingNote.count(),
    prisma.preparationToolLink.count(),
  ]);

  if (currentCounts.some((count) => count > 0)) {
    throw new Error(
      `La base de datos ya contiene datos en tablas que utiliza esta importación (${currentCounts.join(", ")}). Por seguridad, no se ha modificado nada.`,
    );
  }

  const typeIdByOldId = new Map<number, number>();
  const teaIdByOldId = new Map<number, number>();
  const benefitIdByCode = new Map<string, number>();
  const noteIdByCode = new Map<string, number>();
  const preparationIdByTeaOldId = new Map<number, number>();
  const teaIdByName = new Map<string, number>();

  await prisma.$transaction(async (tx) => {
    for (let index = 0; index < types.length; index++) {
      const row = types[index];
      const created = await tx.teaType.create({
        data: { name: String(row.name) },
      });
      typeIdByOldId.set(index + 1, created.id);
    }

    for (const row of symptoms) {
      const created = await tx.benefit.create({
        data: { code: String(row.key_name), label: String(row.label) },
      });
      benefitIdByCode.set(String(row.key_name), created.id);
    }

    for (const row of flavors) {
      const created = await tx.tastingNote.create({
        data: { code: String(row.key_name), label: String(row.label) },
      });
      noteIdByCode.set(String(row.key_name), created.id);
    }

    for (let index = 0; index < teas.length; index++) {
      const row = teas[index];
      const oldTypeId = Number(row.type_id);
      const teaTypeId = typeIdByOldId.get(oldTypeId);
      if (!teaTypeId)
        throw new Error(
          `No existe el tipo V1 ${oldTypeId} para el té ${row.name}.`,
        );

      const created = await tx.tea.create({
        data: {
          name: String(row.name),
          description: String(row.description),
          imageUrl: row.image === null ? null : String(row.image),
          teaTypeId,
        },
      });
      const oldTeaId = index + 1;
      teaIdByOldId.set(oldTeaId, created.id);
      teaIdByName.set(String(row.name), created.id);
    }

    for (const row of preparations) {
      const oldTeaId = Number(row.tea_id);
      const teaId = teaIdByOldId.get(oldTeaId);
      if (!teaId)
        throw new Error(
          `La preparación referencia al té V1 ${oldTeaId}, que no existe.`,
        );

      const created = await tx.preparation.create({
        data: {
          teaId,
          name: "Preparación principal",
          method: row.method_name === null ? null : String(row.method_name),
          temperature: String(row.temperature),
          time: String(row.brew_time),
          quantity: String(row.amount),
          waterVolumeMl: null,
          isPrimary: !preparationIdByTeaOldId.has(oldTeaId),
        },
      });
      if (!preparationIdByTeaOldId.has(oldTeaId)) {
        preparationIdByTeaOldId.set(oldTeaId, created.id);
      }
    }

    for (const row of tools) {
      const oldTeaId = Number(row.tea_id);
      const teaId = teaIdByOldId.get(oldTeaId);
      const preparationId = preparationIdByTeaOldId.get(oldTeaId);
      if (!teaId || !preparationId) {
        throw new Error(
          `El utensilio del té V1 ${oldTeaId} no tiene un té o preparación correspondiente.`,
        );
      }

      const description = String(row.description);
      const separator = description.indexOf(":");
      const name =
        separator >= 0 ? description.slice(0, separator).trim() : description;
      const detail =
        separator >= 0 ? description.slice(separator + 1).trim() : description;
      const tool = await tx.preparationTool.create({
        data: { name, description: detail },
      });
      await tx.preparationToolLink.create({
        data: { preparationId, toolId: tool.id },
      });
    }

    for (const relation of symptomRelations) {
      const teaId = teaIdByName.get(relation.teaName);
      if (!teaId)
        throw new Error(
          `No se encontró el té de la relación de beneficio: ${relation.teaName}.`,
        );
      for (const code of relation.keys) {
        const benefitId = benefitIdByCode.get(code);
        if (!benefitId)
          throw new Error(`No se encontró el beneficio V1: ${code}.`);
        await tx.teaBenefit.create({ data: { teaId, benefitId } });
      }
    }

    for (const relation of flavorRelations) {
      const teaId = teaIdByName.get(relation.teaName);
      if (!teaId)
        throw new Error(
          `No se encontró el té de la relación de nota de cata: ${relation.teaName}.`,
        );
      for (const code of relation.keys) {
        const tastingNoteId = noteIdByCode.get(code);
        if (!tastingNoteId)
          throw new Error(`No se encontró la nota de cata V1: ${code}.`);
        await tx.teaTastingNote.create({ data: { teaId, tastingNoteId } });
      }
    }
  });

  const finalCounts = await prisma.$transaction([
    prisma.teaType.count(),
    prisma.tea.count(),
    prisma.benefit.count(),
    prisma.tastingNote.count(),
    prisma.preparation.count(),
    prisma.preparationTool.count(),
    prisma.teaBenefit.count(),
    prisma.teaTastingNote.count(),
    prisma.preparationToolLink.count(),
  ]);

  console.log("\nImportación Te-Ologia V1 completada.");
  console.table({
    tipos: finalCounts[0],
    tes: finalCounts[1],
    beneficios: finalCounts[2],
    notasDeCata: finalCounts[3],
    preparaciones: finalCounts[4],
    utensilios: finalCounts[5],
    relacionesBeneficios: finalCounts[6],
    relacionesNotas: finalCounts[7],
    relacionesUtensilios: finalCounts[8],
  });
}

main()
  .catch((error) => {
    console.error("\nLa importación se ha detenido:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
