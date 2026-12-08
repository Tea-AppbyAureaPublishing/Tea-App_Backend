import express from "express";
import helmet from "helmet";
import cors from "cors";
import { prisma } from "./config/database";
import authRoutes from "./routes/auth.routes";
import { errorHandler } from "./middlewares/error.middleware";
import usersRoutes from "./routes/users.routes";
import catalogRoutes from "./routes/catalog.routes";
import benefitsRoutes from "./routes/benefits.routes";
import tastingNotesRoutes from "./routes/tasting-notes.routes";
import favoritesRoutes from "./routes/favorites.routes";
import personalTeasRoutes from "./routes/personal-teas.routes";

const app = express();

// Middlewares de seguridad
app.use(helmet());
const allowedOrigins = [
  "http://localhost:4200",
  process.env.CORS_ORIGIN,
].filter((origin): origin is string => Boolean(origin));

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

// Permitir recibir JSON
app.use(express.json());
app.use("/api/auth", authRoutes);

// Ruta de comprobación
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Tea-App API funcionando correctamente",
  });
});

app.get("/api/health/db", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    console.error("Error de conexión con PostgreSQL:", error);

    res.status(503).json({
      status: "error",
      database: "disconnected",
    });
  }
});

app.use("/api/users", usersRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/personal-teas", personalTeasRoutes);

app.use("/api", catalogRoutes);
app.use("/api/benefits", benefitsRoutes);
app.use("/api/tasting-notes", tastingNotesRoutes);

app.use(errorHandler);

export default app;
