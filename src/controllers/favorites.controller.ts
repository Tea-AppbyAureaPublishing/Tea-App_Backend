import type { Request, Response, NextFunction } from "express";
import {
  createFavoriteSchema,
  favoriteParamsSchema,
} from "../schemas/favorites.schema";
import {
  addFavorite,
  FavoriteServiceError,
  getFavorites,
  removeFavorite,
} from "../services/favorites.service";

export const getFavoritesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const result = await getFavorites({ userId: req.user.sub });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const addFavoriteController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const input = createFavoriteSchema.parse(req.body);
    const result = await addFavorite(req.user.sub, input);

    res.status(result.created ? 201 : 200).json({
      message: result.created
        ? "Añadido a favoritos"
        : "El elemento ya estaba en favoritos",
      data: result.favorite,
    });
  } catch (error) {
    if (error instanceof FavoriteServiceError) {
      res.status(error.statusCode).json({ message: error.message });
      return;
    }

    next(error);
  }
};

export const removeFavoriteController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const { type, id } = favoriteParamsSchema.parse(req.params);
    const result = await removeFavorite(req.user.sub, type, id);

    res.status(200).json({
      message: result.deleted
        ? "Eliminado de favoritos"
        : "El elemento no estaba en favoritos",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
