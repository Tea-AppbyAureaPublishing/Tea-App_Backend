# Configuración de entornos — Tea-App Backend

**Versión:** 1.0 · **Fecha:** 26/11/2026

## 1. Objetivo

Este documento describe cómo separar los entornos de desarrollo y pruebas del backend de Tea-App y cómo preparar la configuración para un futuro despliegue.

La arquitectura utiliza una API Node.js/Express que accede a PostgreSQL mediante Prisma. Angular y Android consumen la API; no deben conectarse directamente a PostgreSQL.

## 2. Entornos

| Entorno | Tecnología | Uso | Estado |
|---|---|---|---|
| Desarrollo | PostgreSQL 16 en Docker | Desarrollo local | Configurado |
| Pruebas | PostgreSQL en Supabase | Validación de conexión y migraciones | Configurado y validado |
| Producción | Pendiente de definir | Servicio real para los clientes | No desplegado |

Supabase es el proveedor de la base de datos de pruebas, no el servidor de la API de Tea-App.

## 3. Entorno local

El archivo `docker-compose.yml` define PostgreSQL 16 con persistencia mediante un volumen Docker y publica el puerto local `5433`, que se conecta con el puerto `5432` del contenedor.

Comandos:

```bash
npm run db:up
```

Para detener el servicio:

```bash
npm run db:down
```

La contraseña de PostgreSQL se obtiene de la variable `POSTGRES_PASSWORD`. No escribir contraseñas directamente en `docker-compose.yml`.

## 4. Entorno de pruebas: Supabase

El proyecto de pruebas configurado es `tea-app-testing`, en la región West EU (Ireland).

La conexión validada desde el backend utiliza Session Pooler en modo sesión, puerto `5432`.

No guardar en Git la contraseña de la base de datos ni las cadenas de conexión completas. No copiar secretos a capturas, documentación, incidencias o mensajes.

## 5. Variables de entorno

Se utilizan archivos independientes:

- `.env`: configuración local.
- `.env.supabase`: configuración de pruebas.
- `.env.example`: plantilla compartible, sin credenciales.

Variables relevantes:

| Variable | Finalidad |
|---|---|
| `DATABASE_URL` | URL de conexión PostgreSQL usada por Prisma Client |
| `DIRECT_URL` | URL de conexión configurada para operaciones de Prisma |
| `NODE_ENV` | Identifica el modo de ejecución |
| `PORT` | Puerto del servidor, si está definido por la aplicación |
| `JWT_SECRET` | Secreto de firma JWT; nunca compartir |
| `BCRYPT_SALT_ROUNDS` | Configuración de hash, si la aplicación la utiliza |

La lista debe mantenerse sincronizada con el código y `.env.example`.

El patrón `.env.*` del `.gitignore` excluye los archivos de entorno específicos, mientras que `.env.example` está permitido explícitamente.

Comprobar el estado de exclusión:

```bash
git check-ignore -v .env.supabase
```

No mostrar ni pegar el contenido completo de `.env` o `.env.supabase` en incidencias o conversaciones.

## 6. Prisma

El proyecto utiliza Prisma 6.19.0. El datasource PostgreSQL de `prisma/schema.prisma` referencia `DATABASE_URL` y `DIRECT_URL`.

Validar el esquema:

```bash
npx prisma validate
```

Generar Prisma Client:

```bash
npx prisma generate
```

En desarrollo local, crear/aplicar migraciones mediante el flujo de desarrollo de Prisma:

```bash
npx prisma migrate dev
```

En entornos compartidos o de pruebas, aplicar las migraciones ya versionadas:

```bash
npx prisma migrate deploy
```

Consultar el estado:

```bash
npx prisma migrate status
```

No utilizar `migrate dev` como procedimiento de despliegue en un entorno compartido. No editar manualmente la estructura de la base de datos sin reflejar el cambio en `schema.prisma` y en una migración.

## 7. Ejecutar comandos con `.env.supabase`

Para ejecutar un comando Prisma con la configuración de pruebas sin modificar el `.env` local:

```bash
DOTENV_CONFIG_PATH=.env.supabase node -r dotenv/config ./node_modules/prisma/build/index.js validate
```

Ejemplo para desplegar las migraciones versionadas en Supabase:

```bash
DOTENV_CONFIG_PATH=.env.supabase node -r dotenv/config ./node_modules/prisma/build/index.js migrate deploy
```

Ejemplo para consultar su estado:

```bash
DOTENV_CONFIG_PATH=.env.supabase node -r dotenv/config ./node_modules/prisma/build/index.js migrate status
```

Antes de ejecutar un comando, verificar que el archivo de entorno corresponde al destino deseado.

## 8. Validaciones realizadas en TEA-107

- El esquema Prisma se validó con la configuración local.
- El esquema Prisma se validó con la configuración de Supabase.
- Se probó una consulta `SELECT 1` mediante Prisma Client.
- Se aplicaron cinco migraciones versionadas en Supabase.
- `migrate status` confirmó que el esquema estaba actualizado.
- `.env.supabase` quedó excluido del control de versiones.

La conexión directa PostgreSQL no estuvo disponible desde el entorno de desarrollo debido a una limitación de IPv6. Se validó Session Pooler en modo sesión.

## 9. Seguridad y buenas prácticas

- No subir `.env`, `.env.supabase` ni otros archivos con secretos.
- Mantener `.env.example` sin valores reales.
- No compartir `JWT_SECRET`, contraseñas ni cadenas de conexión.
- No ejecutar migraciones contra producción sin revisión y copia de seguridad.
- No ejecutar seeds en bases de datos con información importante sin revisar previamente su comportamiento.
- Limitar CORS a los orígenes necesarios en producción.
- Utilizar HTTPS para la API publicada.
- Mantener las migraciones versionadas en Git.

## 10. Preparación para producción

El despliegue del backend en Hostinger está pendiente. Antes de considerarlo operativo habrá que:

1. Confirmar el servicio de hosting y su compatibilidad con Node.js.
2. Definir el proveedor PostgreSQL de producción.
3. Configurar las variables de entorno de producción de forma segura.
4. Configurar el comando de compilación y arranque.
5. Aplicar las migraciones versionadas con `prisma migrate deploy`.
6. Configurar dominio, HTTPS, CORS y health check.
7. Probar autenticación, endpoints y conexión a base de datos desde el entorno publicado.
8. Documentar el procedimiento de despliegue y reversión.

Hasta completar estas tareas, Hostinger no debe describirse como un entorno desplegado ni Supabase como la base de datos de producción.
