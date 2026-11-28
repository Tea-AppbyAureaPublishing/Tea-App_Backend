import { prisma } from "../config/database";
import type { CatalogQuery } from "../schemas/catalog.schema";

export const getTeas = async (query: CatalogQuery) => {
  const { page, limit, benefits, notes } = query;

  // Filtros del catálogo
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

  // Consultamos los tés y el total de resultados
  const [teas, total] = await prisma.$transaction([
    prisma.tea.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { name: "asc" },
      include: {
        teaType: true,

        benefits: {
          include: {
            benefit: true,
          },
        },

        tastingNotes: {
          include: {
            tastingNote: true,
          },
        },

        preparations: {
          select: {
            id: true,
            name: true,
            method: true,
            temperature: true,
            time: true,
            quantity: true,
            waterVolumeMl: true,
            isPrimary: true,
          },
        },
      },
    }),

    prisma.tea.count({ where }),
  ]);

  return {
    data: teas.map((tea) => ({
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
        waterVolumeMl: preparation.waterVolumeMl,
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
      waterVolumeMl: preparation.waterVolumeMl,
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
      productUrl: listing.productUrl,
      price: listing.price?.toString() ?? null,
      currency: listing.currency,
      checkedAt: listing.checkedAt,
    })),
  };
};

/**
 * Lista únicamente las infusiones publicadas.
 * Los filtros mantienen la misma lógica que el catálogo de tés:
 * OR dentro de cada grupo y AND entre beneficios y notas.
 */
export const getInfusions = async (query: CatalogQuery) => {
  const { page, limit, benefits, notes } = query;

  const where = {
    isPublished: true,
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
      },
    }),
    prisma.infusion.count({ where }),
  ]);

  return {
    data: infusions.map((infusion) => ({
      id: infusion.id,
      name: infusion.name,
      botanicalName: infusion.botanicalName,
      plantPart: infusion.plantPart,
      plantParts: infusion.plantParts,
      category: infusion.category,
      benefits: infusion.benefits.map(({ benefit }) => ({
        code: benefit.code,
        label: benefit.label,
      })),
      tastingNotes: infusion.tastingNotes.map(({ tastingNote }) => ({
        code: tastingNote.code,
        label: tastingNote.label,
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
 * Devuelve la ficha completa de una infusión publicada.
 * Las infusiones no publicadas se tratan como inexistentes para la API pública.
 */
export const getInfusionById = async (id: number) => {
  const infusion = await prisma.infusion.findFirst({
    where: {
      id,
      isPublished: true,
    },
    include: {
      benefits: {
        include: { benefit: true },
      },
      tastingNotes: {
        include: { tastingNote: true },
      },
      preparations: true,
    },
  });

  if (!infusion) return null;

  return {
    id: infusion.id,
    name: infusion.name,
    description: infusion.description,
    botanicalName: infusion.botanicalName,
    plantPart: infusion.plantPart,
    plantParts: infusion.plantParts,
    category: infusion.category,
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
      waterVolumeMl: preparation.waterVolumeMl,
      instructions: preparation.instructions,
      isPrimary: preparation.isPrimary,
    })),
  };
};
