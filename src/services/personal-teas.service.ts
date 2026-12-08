import { Prisma } from "@prisma/client";
import { prisma } from "../config/database";
import type {
  CreatePersonalTeaInput,
  UpdatePersonalTeaInput,
} from "../schemas/personal-teas.schema";

// Error controlado para comunicar errores HTTP
export class PersonalTeaServiceError extends Error {
  constructor(
    message: string,
    public statusCode: number,
  ) {
    super(message);
    this.name = "PersonalTeaServiceError";
  }
}

// Relaciones que devolveremos junto al registro personal.
const personalTeaInclude = {
  benefits: {
    include: {
      benefit: {
        select: {
          id: true,
          code: true,
          label: true,
        },
      },
    },
  },
  tastingNotes: {
    include: {
      tastingNote: {
        select: {
          id: true,
          code: true,
          label: true,
        },
      },
    },
  },
  preparations: {
    orderBy: { id: "asc" as const },
  },
};

// Comprueba que los beneficios y las notas existen en sus catálogos.
const validateRelations = async (
  tx: Prisma.TransactionClient,
  benefitIds?: number[],
  tastingNoteIds?: number[],
) => {
  if (benefitIds && benefitIds.length > 0) {
    const benefits = await tx.benefit.findMany({
      where: { id: { in: benefitIds } },
      select: { id: true },
    });

    if (benefits.length !== benefitIds.length) {
      throw new PersonalTeaServiceError(
        "Uno o varios beneficios no existen",
        400,
      );
    }
  }

  if (tastingNoteIds && tastingNoteIds.length > 0) {
    const notes = await tx.tastingNote.findMany({
      where: { id: { in: tastingNoteIds } },
      select: { id: true },
    });

    if (notes.length !== tastingNoteIds.length) {
      throw new PersonalTeaServiceError(
        "Una o varias notas de cata no existen",
        400,
      );
    }
  }
};

/**
 * Lista los registros personales del usuario autenticado.
 */
export const getPersonalTeas = async (userId: number) => {
  const data = await prisma.personalTea.findMany({
    where: { userId },
    include: personalTeaInclude,
    orderBy: { updatedAt: "desc" },
  });

  return { data };
};

/**
 * Consulta un registro personal comprobando su propietario.
 */
export const getPersonalTeaById = async (userId: number, id: number) => {
  const personalTea = await prisma.personalTea.findFirst({
    where: { id, userId },
    include: personalTeaInclude,
  });

  if (!personalTea) {
    throw new PersonalTeaServiceError("Registro personal no encontrado", 404);
  }

  return personalTea;
};

/**
 * Crea un registro personal con sus beneficios,
 * notas de cata y métodos de preparación.
 */
export const createPersonalTea = async (
  userId: number,
  input: CreatePersonalTeaInput,
) => {
  try {
    return await prisma.$transaction(async (tx) => {
      await validateRelations(tx, input.benefitIds, input.tastingNoteIds);

      const personalTea = await tx.personalTea.create({
        data: {
          userId,
          name: input.name,
          type: input.type,
          description: input.description,
        },
      });

      if (input.benefitIds && input.benefitIds.length > 0) {
        await tx.personalTeaBenefit.createMany({
          data: input.benefitIds.map((benefitId) => ({
            personalTeaId: personalTea.id,
            benefitId,
          })),
        });
      }

      if (input.tastingNoteIds && input.tastingNoteIds.length > 0) {
        await tx.personalTeaTastingNote.createMany({
          data: input.tastingNoteIds.map((tastingNoteId) => ({
            personalTeaId: personalTea.id,
            tastingNoteId,
          })),
        });
      }

      if (input.preparations && input.preparations.length > 0) {
        await tx.personalTeaPreparation.createMany({
          data: input.preparations.map((preparation) => ({
            personalTeaId: personalTea.id,
            ...preparation,
          })),
        });
      }

      return tx.personalTea.findUniqueOrThrow({
        where: { id: personalTea.id },
        include: personalTeaInclude,
      });
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new PersonalTeaServiceError(
        "Ya existe un registro de ese tipo con ese nombre",
        409,
      );
    }

    throw error;
  }
};

/**
 * Actualiza un registro personal.
 * Solo modifica las relaciones que se hayan enviado.
 */
export const updatePersonalTea = async (
  userId: number,
  id: number,
  input: UpdatePersonalTeaInput,
) => {
  try {
    return await prisma.$transaction(async (tx) => {
      const existing = await tx.personalTea.findFirst({
        where: { id, userId },
        select: { id: true },
      });

      if (!existing) {
        throw new PersonalTeaServiceError(
          "Registro personal no encontrado",
          404,
        );
      }

      await validateRelations(tx, input.benefitIds, input.tastingNoteIds);

      const updateData: Prisma.PersonalTeaUpdateManyMutationInput = {};

      if (input.name !== undefined) {
        updateData.name = input.name;
      }

      if (input.type !== undefined) {
        updateData.type = input.type;
      }

      if (input.description !== undefined) {
        updateData.description = input.description;
      }

      await tx.personalTea.updateMany({
        where: { id, userId },
        data: updateData,
      });

      // Si se envían beneficios y notas de cata, sustituimos las asociaciones anteriores.
      if (input.benefitIds !== undefined) {
        await tx.personalTeaBenefit.deleteMany({
          where: { personalTeaId: id },
        });

        if (input.benefitIds.length > 0) {
          await tx.personalTeaBenefit.createMany({
            data: input.benefitIds.map((benefitId) => ({
              personalTeaId: id,
              benefitId,
            })),
          });
        }
      }

      if (input.tastingNoteIds !== undefined) {
        await tx.personalTeaTastingNote.deleteMany({
          where: { personalTeaId: id },
        });

        if (input.tastingNoteIds.length > 0) {
          await tx.personalTeaTastingNote.createMany({
            data: input.tastingNoteIds.map((tastingNoteId) => ({
              personalTeaId: id,
              tastingNoteId,
            })),
          });
        }
      }

      if (input.preparations !== undefined) {
        await tx.personalTeaPreparation.deleteMany({
          where: { personalTeaId: id },
        });

        if (input.preparations.length > 0) {
          await tx.personalTeaPreparation.createMany({
            data: input.preparations.map((preparation) => ({
              personalTeaId: id,
              ...preparation,
            })),
          });
        }
      }

      return tx.personalTea.findFirstOrThrow({
        where: { id, userId },
        include: personalTeaInclude,
      });
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new PersonalTeaServiceError(
        "Ya existe un registro de ese tipo con ese nombre",
        409,
      );
    }

    throw error;
  }
};

/**
 * Elimina exclusivamente el registro personal del usuario.
 */
export const deletePersonalTea = async (userId: number, id: number) => {
  const result = await prisma.personalTea.deleteMany({
    where: { id, userId },
  });

  if (result.count === 0) {
    throw new PersonalTeaServiceError("Registro personal no encontrado", 404);
  }

  return { deleted: true };
};
