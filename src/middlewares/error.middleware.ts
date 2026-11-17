import { Request, Response, NextFunction } from "express";

import { ZodError } from "zod";
import { Prisma } from "@prisma/client";

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error(error);

  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Datos no válidos",
      errors: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return res.status(500).json({
      message: "Error al consultar la base de datos",
    });
  }

  return res.status(500).json({
    message: "Error interno del servidor",
  });
};
