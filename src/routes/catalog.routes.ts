import { Router } from "express";
import {
  getTeasController,
  getTeaByIdController,
  getInfusionsController,
  getInfusionByIdController,
} from "../controllers/catalog.controller";

const router = Router();

// Catálogo de tés
router.get("/teas", getTeasController);
router.get("/teas/:id", getTeaByIdController);

// Catálogo de infusiones
router.get("/infusions", getInfusionsController);
router.get("/infusions/:id", getInfusionByIdController);

export default router;
