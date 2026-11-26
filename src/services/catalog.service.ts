import { prisma } from "../config/database";
import type { CatalogQuery } from "../schemas/catalog.schema";

export const getTeas = async (query: CatalogQuery) => {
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
      },
    }),

    prisma.tea.count({ where }),
  ]);

  return {
    data: teas.map((tea) => ({
      id: tea.id,
      name: tea.name,
      type: {
        id: tea.teaType.id,
        name: tea.teaType.name,
      },
      imageUrl: tea.imageUrl,
      benefits: tea.benefits.map(({ benefit }) => ({
        code: benefit.code,
        label: benefit.label,
      })),
      tastingNotes: tea.tastingNotes.map(({ tastingNote }) => ({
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

export const getTeaById = async (id: number) => {
  const tea = await prisma.tea.findUnique({
    where: { id },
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
        include: {
          tools: {
            include: {
              tool: true,
            },
          },
        },
      },

      storeListings: {
        where: {
          store: {
            isActive: true,
          },
        },
        include: {
          store: true,
        },
      },
    },
  });

  if (!tea) {
    return null;
  }

  return {
    id: tea.id,
    name: tea.name,
    description: tea.description,
    imageUrl: tea.imageUrl,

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
