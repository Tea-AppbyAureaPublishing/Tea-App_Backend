import { z } from "zod";

// Tipos de registros personales admitidos.
export const personalTeaTypeSchema = z.enum(["TEA", "INFUSION"]);

// Validación de cada método de preparación.
export const personalTeaPreparationSchema = z
  .object({
    name: z.string().trim().min(1).max(120).optional(),
    method: z.string().trim().max(80).nullable().optional(),
    temperature: z.string().trim().max(100).nullable().optional(),
    time: z.string().trim().max(100).nullable().optional(),
    quantity: z.string().trim().max(100).nullable().optional(),
    instructions: z.string().trim().nullable().optional(),
  })
  .strict();

// Datos comunes para crear y modificar un registro.
const personalTeaBaseSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(150, "El nombre no puede superar los 150 caracteres"),

  type: personalTeaTypeSchema,

  description: z.string().trim().nullable().optional(),

  benefitIds: z
    .array(z.number().int().positive())
    .refine((ids) => new Set(ids).size === ids.length, {
      message: "No se pueden repetir beneficios",
    })
    .optional(),

  tastingNoteIds: z
    .array(z.number().int().positive())
    .refine((ids) => new Set(ids).size === ids.length, {
      message: "No se pueden repetir notas de cata",
    })
    .optional(),

  preparations: z.array(personalTeaPreparationSchema).optional(),
});

// Esquema para crear un registro.
export const createPersonalTeaSchema = personalTeaBaseSchema.strict();

// Esquema para actualizar parcialmente un registro.
export const updatePersonalTeaSchema = personalTeaBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes proporcionar al menos un campo para actualizar",
  });

// Validación del id recibido en la URL.
export const personalTeaIdSchema = z.object({
  id: z.coerce
    .number()
    .int("El identificador debe ser un número entero")
    .positive("El identificador debe ser positivo"),
});

export type CreatePersonalTeaInput = z.infer<typeof createPersonalTeaSchema>;

export type UpdatePersonalTeaInput = z.infer<typeof updatePersonalTeaSchema>;

export type PersonalTeaPreparationInput = z.infer<
  typeof personalTeaPreparationSchema
>;
