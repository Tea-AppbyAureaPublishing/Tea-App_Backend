import { prisma } from "../config/database";

/**
 * Devuelve el catálogo común de notas de cata.
 * Las notas pueden estar asociadas tanto a tés como a infusiones.
 */
export const getTastingNotes = async () => {
  const tastingNotes = await prisma.tastingNote.findMany({
    select: {
      id: true,
      code: true,
      label: true,
    },
    orderBy: {
      label: "asc",
    },
  });

  return { data: tastingNotes };
};
