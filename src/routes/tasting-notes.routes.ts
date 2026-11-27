import { Router } from "express";
import { getTastingNotesController } from "../controllers/tasting-notes.controller";

const router = Router();

router.get("/", getTastingNotesController);

export default router;
