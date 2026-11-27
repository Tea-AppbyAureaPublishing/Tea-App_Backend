import { Router } from "express";
import { getBenefitsController } from "../controllers/benefits.controller";

const router = Router();

router.get("/", getBenefitsController);

export default router;
