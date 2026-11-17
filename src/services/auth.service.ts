import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";

import { prisma } from "../config/database";
import { registerSchema, RegisterInput } from "../schemas/auth.schema";

// Errores propios del servicio de autenticación
export class AuthServiceError extends Error {
  constructor(
    message: string,
    public statusCode: number,
  ) {
    super(message);
    this.name = "AuthServiceError";
  }
}

// Registrar un usuario
export const registerUser = async (input: RegisterInput) => {
  // 1. Validar los datos recibidos
  const validatedData = registerSchema.parse(input);

  // 2. Comprobar la configuración JWT
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret || Buffer.byteLength(jwtSecret, "utf8") < 32) {
    throw new Error("JWT_SECRET no está configurado correctamente");
  }

  // 3. Comprobar si el correo ya existe
  const existingUser = await prisma.user.findUnique({
    where: {
      email: validatedData.email,
    },
  });

  if (existingUser) {
    throw new AuthServiceError("El correo electrónico ya está registrado", 409);
  }

  // 4. Generar el hash de la contraseña
  const passwordHash = await bcrypt.hash(validatedData.password, 12);

  // 5. Crear el usuario en PostgreSQL
  let user;

  try {
    user = await prisma.user.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        passwordHash,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });
  } catch (error: unknown) {
    // Evitar duplicados incluso si dos registros
    // llegan simultáneamente
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new AuthServiceError(
        "El correo electrónico ya está registrado",
        409,
      );
    }

    throw error;
  }

  const expiresIn = process.env.JWT_EXPIRES_IN || "1d";

  // 6. Generar el token de acceso
  const token = jwt.sign({ userId: user.id }, jwtSecret, {
    expiresIn: expiresIn as SignOptions["expiresIn"],
  });

  // 7. Devolver el usuario y el token
  return {
    user,
    token,
  };
};
