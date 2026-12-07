import { z } from "zod";

export const favoriteTypeSchema = z.enum(["tea", "infusion"]);

export const createFavoriteSchema = z
  .object({
    type: favoriteTypeSchema,
    itemId: z.number().int().positive("El identificador debe ser positivo"),
  })
  .strict();

export const favoriteParamsSchema = z.object({
  type: favoriteTypeSchema,
  id: z.coerce
    .number()
    .int("El identificador debe ser un número entero")
    .positive("El identificador debe ser positivo"),
});

export type FavoriteType = z.infer<typeof favoriteTypeSchema>;
export type CreateFavoriteInput = z.infer<typeof createFavoriteSchema>;
