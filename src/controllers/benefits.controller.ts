import type { Request, Response, NextFunction } from "express";
import { getBenefits } from "../services/benefits.service";

export const getBenefitsController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await getBenefits();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
