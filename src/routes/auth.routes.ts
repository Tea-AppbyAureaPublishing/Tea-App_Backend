import { Router } from "express";
import { register } from "../controllers/auth.controller";
import { rateLimit } from "express-rate-limit";

const router = Router();

// Limitar intentos de registro
const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Demasiados intentos de registro. Inténtalo más tarde.",
  },
});

// POST /api/auth/register
router.post("/register", registerLimiter, register);

export default router;
