import { Prisma } from "@prisma/client";
import { prisma } from "../config/database";
import type { CatalogQuery, TeaCatalogQuery } from "../schemas/catalog.schema";

export const getTeas = async (query: TeaCatalogQuery) => {
  const { page, limit, benefits, notes, search, types, sort } = query;

  const conditions = [];

  if (search) {
    conditions.push(
      Prisma.sql`unaccent(lower(t."name")) LIKE unaccent(lower(${"%" + search + "%"}))`,
    );
  }

  if (types?.length) {
    conditions.push(Prisma.sql`
      EXISTS (
        SELECT 1
        FROM "tea_types" tt
        WHERE tt."id" = t."teaTypeId"
          AND unaccent(lower(tt."name")) IN (
            ${Prisma.join(types.map((type) => Prisma.sql`unaccent(lower(${type}))`))}
          )
      )
    `);
  }

  if (benefits?.length) {
    conditions.push(Prisma.sql`
      EXISTS (
        SELECT 1
        FROM "tea_benefits" tb
        INNER JOIN "benefits" b ON b."id" = tb."benefitId"
        WHERE tb."teaId" = t."id"
          AND b."code" IN (${Prisma.join(benefits)})
      )
    `);
  }

  if (notes?.length) {
    conditions.push(Prisma.sql`
      EXISTS (
        SELECT 1
        FROM "tea_tasting_notes" tn
        INNER JOIN "tasting_notes" n ON n."id" = tn."tastingNoteId"
        WHERE tn."teaId" = t."id"
          AND n."code" IN (${Prisma.join(notes)})
      )
    `);
  }

  const whereSql = conditions.length
    ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
    : Prisma.empty;

  const orderSql = sort === "desc" ? Prisma.sql`DESC` : Prisma.sql`ASC`;

  const [matchingRows, countRows] = await prisma.$transaction([
    prisma.$queryRaw<Array<{ id: number }>>(Prisma.sql`
      SELECT t."id"
      FROM "teas" t
      ${whereSql}
      ORDER BY unaccent(lower(t."name")) ${orderSql}, t."id" ASC
      LIMIT ${limit}
      OFFSET ${(page - 1) * limit}
    `),
    prisma.$queryRaw<Array<{ total: bigint }>>(Prisma.sql`
      SELECT COUNT(*)::bigint AS total
      FROM "teas" t
      ${whereSql}
    `),
  ]);

  const ids = matchingRows.map((row) => row.id);

  const teas = ids.length
    ? await prisma.tea.findMany({
        where: { id: { in: ids } },
        include: {
          teaType: true,
          benefits: { include: { benefit: true } },
          tastingNotes: { include: { tastingNote: true } },
          preparations: {
            select: {
              id: true,
              name: true,
              method: true,
              temperature: true,
              time: true,
              quantity: true,
              isPrimary: true,
            },
          },
        },
      })
    : [];

  const teasById = new Map(teas.map((tea) => [tea.id, tea]));

  const orderedTeas = ids
    .map((id) => teasById.get(id))
    .filter((tea): tea is (typeof teas)[number] => tea !== undefined);

  const total = Number(countRows[0]?.total ?? 0n);

  return {
    data: orderedTeas.map((tea) => ({
      id: tea.id,
      name: tea.name,
      description: tea.description,
      type: {
        id: tea.teaType.id,
        name: tea.teaType.name,
      },
      benefits: tea.benefits.map(({ benefit }) => ({
        code: benefit.code,
        label: benefit.label,
      })),
      tastingNotes: tea.tastingNotes.map(({ tastingNote }) => ({
        code: tastingNote.code,
        label: tastingNote.label,
      })),
      preparations: tea.preparations.map((preparation) => ({
        id: preparation.id,
        name: preparation.name,
        method: preparation.method,
        temperature: preparation.temperature,
        time: preparation.time,
        quantity: preparation.quantity,
        isPrimary: preparation.isPrimary,
      })),
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getTeaById = async (id: number) => {
  const tea = await prisma.tea.findUnique({
    where: { id },
    include: {
      teaType: true,
      benefits: { include: { benefit: true } },
      tastingNotes: { include: { tastingNote: true } },
      preparations: {
        include: {
          tools: {
            include: { tool: true },
          },
        },
      },
      storeListings: {
        where: {
          store: { isActive: true },
        },
        include: { store: true },
      },
    },
  });

  if (!tea) return null;

  return {
    id: tea.id,
    name: tea.name,
    description: tea.description,
    type: {
      id: tea.teaType.id,
      name: tea.teaType.name,
    },
    benefits: tea.benefits.map(({ benefit }) => ({
      code: benefit.code,
      label: benefit.label,
    })),
    tastingNotes: tea.tastingNotes.map(({ tastingNote }) => ({
      code: tastingNote.code,
      label: tastingNote.label,
    })),
    preparations: tea.preparations.map((preparation) => ({
      id: preparation.id,
      name: preparation.name,
      method: preparation.method,
      temperature: preparation.temperature,
      time: preparation.time,
      quantity: preparation.quantity,
      instructions: preparation.instructions,
      isPrimary: preparation.isPrimary,
      tools: preparation.tools.map(({ tool }) => ({
        id: tool.id,
        name: tool.name,
        description: tool.description,
      })),
    })),
    stores: tea.storeListings.map((listing) => ({
      id: listing.store.id,
      name: listing.store.name,
      websiteUrl: listing.store.websiteUrl,
      productName: listing.productName,
      productUrl: listing.productUrl,
      price: listing.price?.toString() ?? null,
      currency: listing.currency,
      quantity: listing.quantity,
      availability: listing.availabilityNote,
      shippingInfo: listing.shippingInfo,
      validationNote: listing.validationNote,
      checkedAt: listing.checkedAt,
    })),
  };
};

/**
 * Lista únicamente las infusiones publicadas.
 * Los filtros mantienen la misma lógica que el catálogo de tés.
 */
export const getInfusions = async (query: CatalogQuery) => {
  const { page, limit, benefits, notes } = query;

  const where = {
    ...(benefits?.length && {
      benefits: {
        some: {
          benefit: {
            code: { in: benefits },
          },
        },
      },
    }),

    ...(notes?.length && {
      tastingNotes: {
        some: {
          tastingNote: {
            code: { in: notes },
          },
        },
      },
    }),
  };

  const [infusions, total] = await prisma.$transaction([
    prisma.infusion.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { name: "asc" },
      include: {
        benefits: {
          include: { benefit: true },
        },
        tastingNotes: {
          include: { tastingNote: true },
        },
        preparations: true,
      },
    }),

    prisma.infusion.count({ where }),
  ]);

  return {
    data: infusions.map((infusion) => ({
      id: infusion.id,
      name: infusion.name,
      description: infusion.description,
      botanicalName: infusion.botanicalName,
      plantParts: infusion.plantParts,
      safetyNotes: infusion.safetyNotes,

      benefits: infusion.benefits.map(({ benefit }) => ({
        code: benefit.code,
        label: benefit.label,
      })),

      tastingNotes: infusion.tastingNotes.map(({ tastingNote }) => ({
        code: tastingNote.code,
        label: tastingNote.label,
      })),

      preparations: infusion.preparations.map((preparation) => ({
        id: preparation.id,
        name: preparation.name,
        method: preparation.method,
        temperature: preparation.temperature,
        time: preparation.time,
        quantity: preparation.quantity,
        instructions: preparation.instructions,
        isPrimary: preparation.isPrimary,
      })),
    })),

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/**
 * Devuelve la ficha completa de una infusión publicada,
 * incluyendo sus tiendas activas.
 */
export const getInfusionById = async (id: number) => {
  const infusion = await prisma.infusion.findFirst({
    where: { id },
    include: {
      benefits: {
        include: { benefit: true },
      },
      tastingNotes: {
        include: { tastingNote: true },
      },
      preparations: true,
      storeListings: {
        where: {
          store: { isActive: true },
        },
        include: {
          store: true,
        },
      },
    },
  });

  if (!infusion) return null;

  return {
    id: infusion.id,
    name: infusion.name,
    description: infusion.description,
    botanicalName: infusion.botanicalName,
    plantParts: infusion.plantParts,
    safetyNotes: infusion.safetyNotes,

    benefits: infusion.benefits.map(({ benefit }) => ({
      code: benefit.code,
      label: benefit.label,
    })),

    tastingNotes: infusion.tastingNotes.map(({ tastingNote }) => ({
      code: tastingNote.code,
      label: tastingNote.label,
    })),

    preparations: infusion.preparations.map((preparation) => ({
      id: preparation.id,
      name: preparation.name,
      method: preparation.method,
      temperature: preparation.temperature,
      time: preparation.time,
      quantity: preparation.quantity,
      instructions: preparation.instructions,
      isPrimary: preparation.isPrimary,
    })),

    stores: infusion.storeListings.map((listing) => ({
      id: listing.store.id,
      name: listing.store.name,
      websiteUrl: listing.store.websiteUrl,
      productUrl: listing.productUrl,
      price: listing.price?.toString() ?? null,
      currency: listing.currency,
      checkedAt: listing.checkedAt,
    })),
  };
};
