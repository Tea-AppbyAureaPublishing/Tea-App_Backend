import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";

import {
  getPersonalTeasController,
  getPersonalTeaByIdController,
  createPersonalTeaController,
  updatePersonalTeaController,
  deletePersonalTeaController,
} from "../controllers/personal-teas.controller";

const router = Router();

// Todas las operaciones requieren autenticación JWT.
router.use(authMiddleware);

router.get("/", getPersonalTeasController);
router.get("/:id", getPersonalTeaByIdController);
router.post("/", createPersonalTeaController);
router.patch("/:id", updatePersonalTeaController);
router.delete("/:id", deletePersonalTeaController);

export default router;
