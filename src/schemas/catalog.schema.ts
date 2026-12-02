import { z } from "zod";

// Convierte una cadena separada por comas en una lista de códigos o nombres.
const codesSchema = z
  .string()
  .trim()
  .transform((value) => value.split(",").map((code) => code.trim()))
  .pipe(z.array(z.string().min(1, "Los valores no pueden estar vacíos")));

// Parámetros comunes a los listados actuales de tés e infusiones.
const paginationAndMetadataSchema = z.object({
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

// El catálogo de tés incorpora búsqueda, tipo y ordenación.
export const teaCatalogQuerySchema = paginationAndMetadataSchema.extend({
  search: z.string().trim().min(1, "La búsqueda no puede estar vacía").max(150).optional(),
  types: codesSchema.optional(),
  sort: z.enum(["asc", "desc"]).default("asc"),
});

// Las infusiones mantienen por ahora los parámetros que ya implementaban.
export const catalogQuerySchema = paginationAndMetadataSchema;

// Identificadores de tés e infusiones.
export const catalogIdSchema = z.object({
  id: z.coerce
    .number()
    .int("El identificador debe ser un número entero")
    .positive("El identificador debe ser positivo"),
});

export type CatalogQuery = z.infer<typeof catalogQuerySchema>;
export type TeaCatalogQuery = z.infer<typeof teaCatalogQuerySchema>;
export type CatalogId = z.infer<typeof catalogIdSchema>;
