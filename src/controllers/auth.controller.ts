import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

import {
  registerUser,
  loginUser,
  AuthServiceError,
} from "../services/auth.service";

// Controlador de registro
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await registerUser(req.body);

    return res.status(201).json(result);
  } catch (error: unknown) {
    console.error("ERROR EN REGISTER:", error);
    // Errores de validación
    if (error instanceof ZodError) {
      return res.status(400).json({
        message: "Datos de registro no válidos",
        errors: error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    // Errores propios del servicio
    if (error instanceof AuthServiceError) {
      return res.status(error.statusCode).json({
        message: error.message,
      });
    }

    // Errores inesperados
    next(error);
  }
};

// Controlador de inicio de sesión
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await loginUser(req.body);

    return res.status(200).json(result);
  } catch (error: unknown) {
    console.error("ERROR EN LOGIN:", error);

    // Errores de validación
    if (error instanceof ZodError) {
      return res.status(400).json({
        message: "Datos de inicio de sesión no válidos",
        errors: error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    // Errores propios del servicio
    if (error instanceof AuthServiceError) {
      return res.status(error.statusCode).json({
        message: error.message,
      });
    }

    // Errores inesperados
    next(error);
  }
};
