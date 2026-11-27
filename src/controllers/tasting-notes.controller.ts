import type { Request, Response, NextFunction } from "express";
import { getTastingNotes } from "../services/tasting-notes.service";

export const getTastingNotesController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await getTastingNotes();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
