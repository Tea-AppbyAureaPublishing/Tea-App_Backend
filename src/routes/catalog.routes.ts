import { Router } from "express";
import {
  getTeasController,
  getTeaByIdController,
} from "../controllers/catalog.controller";

const router = Router();

// GET /api/teas
router.get("/teas", getTeasController);

router.get("/teas/:id", getTeaByIdController);

export default router;
