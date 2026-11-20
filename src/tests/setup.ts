import "dotenv/config";

const testDatabaseUrl = process.env.DATABASE_URL_TEST;

if (!testDatabaseUrl) {
  throw new Error("Falta DATABASE_URL_TEST en el archivo .env");
}

const databaseUrl = new URL(testDatabaseUrl);

if (databaseUrl.pathname !== "/tea_app_test") {
  throw new Error(
    "Por seguridad, los tests solo pueden ejecutarse contra tea_app_test",
  );
}

process.env.DATABASE_URL = testDatabaseUrl;
