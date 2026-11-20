import { Request, Response } from "express";
import { prisma } from "../config/database";

export const getMe = async (req: Request, res: Response) => {
  try {
    // Comprobar que existe un usuario autenticado
    if (!req.user) {
      return res.status(401).json({ message: "No autorizado" });
    }

    // Buscar al usuario mediante el email del token
    const user = await prisma.user.findUnique({
      where: { email: req.user.email },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("ERROR EN GET ME:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
    });
  }
};
