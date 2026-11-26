import type { Request, Response, NextFunction } from "express";
import { getTeas, getTeaById } from "../services/catalog.service";
import { catalogQuerySchema, catalogIdSchema } from "../schemas/catalog.schema";

export const getTeasController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = catalogQuerySchema.parse(req.query);

    const result = await getTeas(query);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getTeaByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = catalogIdSchema.parse(req.params);

    const result = await getTeaById(id);

    if (!result) {
      res.status(404).json({
        message: "Té no encontrado",
      });
      return;
    }

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
