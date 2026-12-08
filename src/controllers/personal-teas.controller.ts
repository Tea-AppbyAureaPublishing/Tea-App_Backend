import type { Request, Response, NextFunction } from "express";

import {
  createPersonalTeaSchema,
  updatePersonalTeaSchema,
  personalTeaIdSchema,
} from "../schemas/personal-teas.schema";

import {
  createPersonalTea,
  getPersonalTeas,
  getPersonalTeaById,
  updatePersonalTea,
  deletePersonalTea,
  PersonalTeaServiceError,
} from "../services/personal-teas.service";

/**
 * GET: Lista todos los registros personales del usuario.
 */
export const getPersonalTeasController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const result = await getPersonalTeas(req.user.sub);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

/**
 * GET: Consulta un registro personal por su identificador.
 */
export const getPersonalTeaByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const { id } = personalTeaIdSchema.parse(req.params);

    const result = await getPersonalTeaById(req.user.sub, id);

    res.status(200).json({ data: result });
  } catch (error) {
    if (error instanceof PersonalTeaServiceError) {
      res.status(error.statusCode).json({ message: error.message });
      return;
    }

    next(error);
  }
};

/**
 * POST: Crea un nuevo registro personal.
 */
export const createPersonalTeaController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const input = createPersonalTeaSchema.parse(req.body);

    const result = await createPersonalTea(req.user.sub, input);

    res.status(201).json({
      message: "Registro personal creado correctamente",
      data: result,
    });
  } catch (error) {
    if (error instanceof PersonalTeaServiceError) {
      res.status(error.statusCode).json({ message: error.message });
      return;
    }

    next(error);
  }
};

/**
 * PATCH: Actualiza un registro personal.
 */
export const updatePersonalTeaController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const { id } = personalTeaIdSchema.parse(req.params);
    const input = updatePersonalTeaSchema.parse(req.body);

    const result = await updatePersonalTea(req.user.sub, id, input);

    res.status(200).json({
      message: "Registro personal actualizado correctamente",
      data: result,
    });
  } catch (error) {
    if (error instanceof PersonalTeaServiceError) {
      res.status(error.statusCode).json({ message: error.message });
      return;
    }

    next(error);
  }
};

/**
 * DELETE: Elimina un registro personal.
 */
export const deletePersonalTeaController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "No autorizado" });
      return;
    }

    const { id } = personalTeaIdSchema.parse(req.params);

    const result = await deletePersonalTea(req.user.sub, id);

    res.status(200).json({
      message: "Registro personal eliminado correctamente",
      data: result,
    });
  } catch (error) {
    if (error instanceof PersonalTeaServiceError) {
      res.status(error.statusCode).json({ message: error.message });
      return;
    }

    next(error);
  }
};
