import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Datos del usuario autenticado disponibles en las peticiones
declare global {
  namespace Express {
    interface Request {
      user?: {
        sub: number;
        email: string;
      };
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const header = req.headers.authorization;

  // Comprobar que existe el encabezado Bearer
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "No autorizado",
      details: [],
    });
  }

  const token = header.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "No autorizado",
      details: [],
    });
  }

  // Comprobar la configuración JWT
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret || Buffer.byteLength(jwtSecret, "utf8") < 32) {
    return res.status(500).json({
      message: "Error de configuración del servidor",
    });
  }

  try {
    const payload = jwt.verify(token, jwtSecret);

    // Comprobar que el contenido del token tiene el formato esperado
    if (
      typeof payload === "object" &&
      payload !== null &&
      "sub" in payload &&
      "email" in payload &&
      typeof payload.sub === "number" &&
      typeof payload.email === "string"
    ) {
      req.user = {
        sub: payload.sub,
        email: payload.email,
      };

      return next();
    }

    return res.status(401).json({
      message: "Token inválido",
      details: [],
    });
  } catch {
    return res.status(401).json({
      message: "Token inválido",
      details: [],
    });
  }
};
