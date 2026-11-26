import { z } from "zod";

// Convierte una cadena separada por comas en un array de códigos.
const codesSchema = z
  .string()
  .trim()
  .transform((value) => value.split(",").map((code) => code.trim()))
  .pipe(z.array(z.string().min(1, "Los códigos no pueden estar vacíos")));

// Parámetros de los listados.
export const catalogQuerySchema = z.object({
  page: z.coerce
    .number()
    .int("La página debe ser un número entero")
    .min(1, "La página mínima es 1")
    .default(1),

  limit: z.coerce
    .number()
    .int("El límite debe ser un número entero")
    .min(1, "El límite mínimo es 1")
    .max(50, "El límite máximo es 50")
    .default(20),

  benefits: codesSchema.optional(),

  notes: codesSchema.optional(),
});

// Identificadores de tés e infusiones.
export const catalogIdSchema = z.object({
  id: z.coerce
    .number()
    .int("El identificador debe ser un número entero")
    .positive("El identificador debe ser positivo"),
});

export type CatalogQuery = z.infer<typeof catalogQuerySchema>;

export type CatalogId = z.infer<typeof catalogIdSchema>;
