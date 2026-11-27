import { prisma } from "../config/database";

/**
 * Devuelve el catálogo común de beneficios.
 * Los beneficios pueden estar asociados tanto a tés como a infusiones.
 */
export const getBenefits = async () => {
  const benefits = await prisma.benefit.findMany({
    select: {
      id: true,
      code: true,
      label: true,
    },
    orderBy: {
      label: "asc",
    },
  });

  return { data: benefits };
};
