import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  addFavoriteController,
  getFavoritesController,
  removeFavoriteController,
} from "../controllers/favorites.controller";

const router = Router();

// Todas las operaciones de favoritos requieren una sesión autenticada.
router.use(authMiddleware);

router.get("/", getFavoritesController);
router.post("/", addFavoriteController);
router.delete("/:type/:id", removeFavoriteController);

export default router;
