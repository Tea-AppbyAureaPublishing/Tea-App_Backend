import { Prisma } from "@prisma/client";
import { prisma } from "../config/database";
import type { CreateFavoriteInput, FavoriteType } from "../schemas/favorites.schema";

export class FavoriteServiceError extends Error {
  constructor(
    message: string,
    public statusCode: number,
  ) {
    super(message);
    this.name = "FavoriteServiceError";
  }
}

type FavoriteUser = {
  userId: number;
};

const mapTeaFavorite = (favorite: {
  createdAt: Date;
  tea: {
    id: number;
    name: string;
    description: string;
    teaType: { id: number; name: string };
  };
}) => ({
  id: favorite.tea.id,
  type: "tea" as const,
  name: favorite.tea.name,
  description: favorite.tea.description,
  teaType: favorite.tea.teaType,
  createdAt: favorite.createdAt,
});

const mapInfusionFavorite = (favorite: {
  createdAt: Date;
  infusion: {
    id: number;
    name: string;
    description: string;
    botanicalName: string | null;
    plantParts: string[];
    safetyNotes: string | null;
  };
}) => ({
  id: favorite.infusion.id,
  type: "infusion" as const,
  name: favorite.infusion.name,
  description: favorite.infusion.description,
  botanicalName: favorite.infusion.botanicalName,
  plantParts: favorite.infusion.plantParts,
  safetyNotes: favorite.infusion.safetyNotes,
  createdAt: favorite.createdAt,
});

/**
 * Devuelve en una única colección los tés y las infusiones favoritos
 * del usuario autenticado.
 */
export const getFavorites = async ({ userId }: FavoriteUser) => {
  const [teaFavorites, infusionFavorites] = await Promise.all([
    prisma.teaFavorite.findMany({
      where: { userId },
      include: {
        tea: {
          select: {
            id: true,
            name: true,
            description: true,
            teaType: { select: { id: true, name: true } },
          },
        },
      },
    }),
    prisma.infusionFavorite.findMany({
      where: { userId },
      include: {
        infusion: {
          select: {
            id: true,
            name: true,
            description: true,
            botanicalName: true,
            plantParts: true,
            safetyNotes: true,
          },
        },
      },
    }),
  ]);

  const data = [
    ...teaFavorites.map(mapTeaFavorite),
    ...infusionFavorites.map(mapInfusionFavorite),
  ].sort((a, b) => {
    const dateDifference = b.createdAt.getTime() - a.createdAt.getTime();
    return dateDifference || a.name.localeCompare(b.name, "es");
  });

  return { data };
};

/**
 * Añade un té o una infusión a favoritos. La operación es idempotente:
 * repetir la petición no crea asociaciones duplicadas.
 */
export const addFavorite = async (
  userId: number,
  input: CreateFavoriteInput,
) => {
  if (input.type === "tea") {
    const tea = await prisma.tea.findUnique({
      where: { id: input.itemId },
      select: { id: true },
    });

    if (!tea) {
      throw new FavoriteServiceError("Té no encontrado", 404);
    }

    const existing = await prisma.teaFavorite.findUnique({
      where: { userId_teaId: { userId, teaId: input.itemId } },
      include: {
        tea: {
          select: {
            id: true,
            name: true,
            description: true,
            teaType: { select: { id: true, name: true } },
          },
        },
      },
    });

    if (existing) {
      return { favorite: mapTeaFavorite(existing), created: false };
    }

    try {
      const favorite = await prisma.teaFavorite.create({
        data: { userId, teaId: input.itemId },
        include: {
          tea: {
            select: {
              id: true,
              name: true,
              description: true,
              teaType: { select: { id: true, name: true } },
            },
          },
        },
      });

      return { favorite: mapTeaFavorite(favorite), created: true };
    } catch (error) {
      // La restricción única también protege frente a dos altas simultáneas.
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        const favorite = await prisma.teaFavorite.findUniqueOrThrow({
          where: { userId_teaId: { userId, teaId: input.itemId } },
          include: {
            tea: {
              select: {
                id: true,
                name: true,
                description: true,
                teaType: { select: { id: true, name: true } },
              },
            },
          },
        });

        return { favorite: mapTeaFavorite(favorite), created: false };
      }

      throw error;
    }
  }

  const infusion = await prisma.infusion.findUnique({
    where: { id: input.itemId },
    select: { id: true },
  });

  if (!infusion) {
    throw new FavoriteServiceError("Infusión no encontrada", 404);
  }

  const existing = await prisma.infusionFavorite.findUnique({
    where: { userId_infusionId: { userId, infusionId: input.itemId } },
    include: {
      infusion: {
        select: {
          id: true,
          name: true,
          description: true,
          botanicalName: true,
          plantParts: true,
          safetyNotes: true,
        },
      },
    },
  });

  if (existing) {
    return { favorite: mapInfusionFavorite(existing), created: false };
  }

  try {
    const favorite = await prisma.infusionFavorite.create({
      data: { userId, infusionId: input.itemId },
      include: {
        infusion: {
          select: {
            id: true,
            name: true,
            description: true,
            botanicalName: true,
            plantParts: true,
            safetyNotes: true,
          },
        },
      },
    });

    return { favorite: mapInfusionFavorite(favorite), created: true };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const favorite = await prisma.infusionFavorite.findUniqueOrThrow({
        where: { userId_infusionId: { userId, infusionId: input.itemId } },
        include: {
          infusion: {
            select: {
              id: true,
              name: true,
              description: true,
              botanicalName: true,
              plantParts: true,
              safetyNotes: true,
            },
          },
        },
      });

      return { favorite: mapInfusionFavorite(favorite), created: false };
    }

    throw error;
  }
};

/**
 * Elimina únicamente la relación de favoritos del usuario.
 * El té o la infusión del catálogo nunca se elimina.
 */
export const removeFavorite = async (
  userId: number,
  type: FavoriteType,
  itemId: number,
) => {
  const result =
    type === "tea"
      ? await prisma.teaFavorite.deleteMany({
          where: { userId, teaId: itemId },
        })
      : await prisma.infusionFavorite.deleteMany({
          where: { userId, infusionId: itemId },
        });

  return { deleted: result.count > 0 };
};
