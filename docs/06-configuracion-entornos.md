# Configuración de entornos — Tea-App Backend

**Versión:** 1.1 · **Fecha:** 07/12/2026

## 1. Objetivo

Este documento describe la configuración de los entornos de desarrollo, pruebas y producción del backend de Tea-App, así como los procedimientos para gestionar las conexiones a PostgreSQL, las migraciones de Prisma y el despliegue de la API.

La arquitectura utiliza una API Node.js/Express que accede a PostgreSQL mediante Prisma. Angular y Android consumen la API REST; ninguno de los clientes debe conectarse directamente a PostgreSQL.

## 2. Entornos

| Entorno    | Tecnología                                        | Uso                                           | Estado                 |
| ---------- | ------------------------------------------------- | --------------------------------------------- | ---------------------- |
| Desarrollo | PostgreSQL 16 en Docker                           | Desarrollo local                              | Configurado            |
| Pruebas    | PostgreSQL en Supabase                            | Validación de conexión, esquema y migraciones | Configurado y validado |
| Producción | API Node.js en Hostinger + PostgreSQL en Supabase | Servicio real para los clientes               | Desplegado y operativo |

### 2.1. Arquitectura de producción

La infraestructura de producción está distribuida entre dos servicios:

- **API REST:** desplegada en Hostinger mediante Node.js.
- **Base de datos:** PostgreSQL gestionado mediante Supabase.

Dominio de la API:

`https://api.aureapublishing.com`

La aplicación backend se ejecuta en el entorno Node.js de Hostinger y utiliza Prisma como ORM para acceder a PostgreSQL.

La conexión entre la API y PostgreSQL se configura mediante variables de entorno. Las credenciales no deben almacenarse en el repositorio.

## 3. Entorno local

El archivo `docker-compose.yml` define PostgreSQL 16 con persistencia mediante un volumen Docker y publica el puerto local `5433`, conectado con el puerto `5432` del contenedor.

Iniciar el servicio:

```bash
npm run db:up
```

Detener el servicio:

```bash
npm run db:down
```

La contraseña de PostgreSQL se obtiene de la variable `POSTGRES_PASSWORD`. No escribir contraseñas directamente en `docker-compose.yml`.

## 4. Entorno de pruebas: Supabase

El proyecto de pruebas configurado es `tea-app-testing`, en la región West EU (Ireland).

La conexión validada desde el backend utiliza Session Pooler en modo sesión, puerto `5432`.

No guardar en Git la contraseña de la base de datos ni las cadenas de conexión completas. No copiar secretos a capturas, documentación, incidencias o mensajes.

El entorno de pruebas debe mantenerse separado de producción para evitar que las pruebas o los procesos de desarrollo modifiquen información real.

## 5. Variables de entorno

Se utilizan archivos independientes para cada entorno:

- `.env`: configuración local.
- `.env.supabase`: configuración de pruebas.
- `.env.example`: plantilla compartible, sin credenciales.
- Configuración de entorno de Hostinger: variables de producción almacenadas fuera del código versionado.

Variables relevantes:

| Variable             | Finalidad                                               |
| -------------------- | ------------------------------------------------------- |
| `DATABASE_URL`       | URL de conexión PostgreSQL utilizada por Prisma Client  |
| `DIRECT_URL`         | URL de conexión configurada para operaciones de Prisma  |
| `NODE_ENV`           | Identifica el modo de ejecución                         |
| `PORT`               | Puerto del servidor, si está definido por la aplicación |
| `JWT_SECRET`         | Secreto de firma JWT; nunca compartir                   |
| `BCRYPT_SALT_ROUNDS` | Configuración del hash, si la aplicación la utiliza     |
| `CORS_ORIGIN`        | Origen autorizado para las peticiones del frontend      |

La lista debe mantenerse sincronizada con el código y `.env.example`.

El patrón `.env.*` del `.gitignore` excluye los archivos de entorno específicos, mientras que `.env.example` está permitido explícitamente.

Comprobar el estado de exclusión:

```bash
git check-ignore -v .env.supabase
```

No mostrar ni pegar el contenido completo de `.env`, `.env.supabase` ni de la configuración de producción.

### 5.1. Configuración de producción en Hostinger

Hostinger mantiene la configuración de producción fuera del directorio público y del código fuente.

La estructura identificada durante la auditoría es:

```text
domains/
└── api.aureapublishing.com/
    ├── public_html/
    └── hbuilds/
        ├── config/
        │   └── .env
        ├── last-source/
        └── versions/
            └── <version>/
                └── nodejs/
```

El enlace `current` apunta a la versión activa del despliegue.

La configuración de producción incluye las variables necesarias para conectar Prisma con PostgreSQL. El archivo `.env` se encuentra protegido mediante permisos de acceso restringidos.

**Importante:** no mostrar, copiar, versionar ni compartir este archivo.

## 6. Prisma

El proyecto utiliza Prisma 6.19.0 y `@prisma/client` 6.19.0.

El datasource PostgreSQL de `prisma/schema.prisma` referencia las variables `DATABASE_URL` y `DIRECT_URL`.

### 6.1. Validación y generación

Validar el esquema:

```bash
npx prisma validate
```

Generar Prisma Client:

```bash
npx prisma generate
```

### 6.2. Gestión de migraciones

En desarrollo local, crear y aplicar migraciones mediante el flujo de desarrollo de Prisma:

```bash
npx prisma migrate dev
```

En entornos compartidos o de producción, aplicar las migraciones ya versionadas:

```bash
npx prisma migrate deploy
```

Consultar el estado de las migraciones:

```bash
npx prisma migrate status
```

No utilizar `migrate dev` como procedimiento de despliegue en un entorno compartido. No editar manualmente la estructura de la base de datos sin reflejar el cambio en `schema.prisma` y en una migración.

### 6.3. Estado de migraciones en producción

A fecha de 07/12/2026, el despliegue de producción contiene las siguientes siete migraciones:

1. `20261112200718_init`
2. `20261112203549_allow_optional_preparation_method`
3. `20261112204109_optional_preparation_water_volume`
4. `20261112204435_remove_preparation_water_volume_default`
5. `20261126130000_infusion_composition_catalog`
6. `20261130181704_align_catalog_schema`
7. `20261130215456_enable_unaccent`

La comprobación se realizó sobre la versión activa de la aplicación en Hostinger.

Resultado obtenido mediante `prisma migrate status`:

```text
7 migrations found in prisma/migrations

Database schema is up to date!
```

Por tanto, el historial de migraciones de producción está sincronizado con las migraciones versionadas presentes en el despliegue.

## 7. Ejecutar comandos con archivos de entorno

Para ejecutar comandos Prisma con una configuración concreta sin modificar el entorno de ejecución, puede utilizarse `dotenv`.

En desarrollo local, con `.env.supabase`:

```bash
DOTENV_CONFIG_PATH=.env.supabase node -r dotenv/config ./node_modules/prisma/build/index.js migrate status
```

### 7.1. Ejecución desde Hostinger mediante SSH

En Hostinger, la sesión SSH no incorpora necesariamente Node.js al `PATH` de forma automática.

Durante la verificación de producción se identificó Node.js 20.20.2 en:

```text
/opt/alt/alt-nodejs20/root/usr/bin/node
```

Para utilizarlo en la sesión SSH:

```bash
export PATH="/opt/alt/alt-nodejs20/root/usr/bin:$PATH"
```

Acceder al directorio de la aplicación:

```bash
cd ~/domains/api.aureapublishing.com/hbuilds/current/nodejs
```

Consultar la versión:

```bash
node -v
npm -v
```

En la verificación realizada se obtuvieron:

- Node.js: `v20.20.2`
- npm: `10.8.2`
- Prisma CLI: `6.19.0`
- Prisma Client: `6.19.0`

Para consultar el estado de las migraciones utilizando la configuración de producción de Hostinger:

```bash
DOTENV_CONFIG_PATH="$HOME/domains/api.aureapublishing.com/hbuilds/config/.env" node -r dotenv/config ./node_modules/prisma/build/index.js migrate status
```

Este comando permite cargar las variables necesarias para Prisma sin mostrar el contenido del archivo `.env`.

La consulta `migrate status` no aplica migraciones ni modifica el esquema.

**Precaución:** comprobar siempre que el directorio de trabajo y el archivo de entorno corresponden al destino deseado antes de ejecutar comandos de Prisma.

No utilizar `migrate deploy`, `migrate dev` o `db push` en producción sin revisión previa, autorización y copia de seguridad.

## 8. Validaciones realizadas

### 8.1. Validaciones de desarrollo y pruebas

Durante la preparación del backend se realizaron las siguientes comprobaciones:

- Validación del esquema Prisma.
- Comprobación de conexión PostgreSQL mediante `SELECT 1`.
- Configuración de conexión con Supabase.
- Aplicación de migraciones versionadas en el entorno de pruebas.
- Exclusión de los archivos de entorno del control de versiones.

La conexión directa PostgreSQL no estuvo disponible desde el entorno de desarrollo debido a una limitación de IPv6. Se validó Session Pooler en modo sesión.

### 8.2. Validaciones de producción

El 07/12/2026 se realizó una comprobación del despliegue de la API en Hostinger.

Resultados:

| Comprobación                                     | Resultado           |
| ------------------------------------------------ | ------------------- |
| API accesible mediante HTTPS                     | Correcto            |
| `/api/health`                                    | HTTP 200            |
| `/api/health/db`                                 | HTTP 200            |
| Conexión con PostgreSQL                          | Correcto            |
| `/api/teas?page=1&limit=2`                       | HTTP 200            |
| Respuesta paginada del catálogo                  | Correcto            |
| Siete migraciones presentes en la versión activa | Correcto            |
| Prisma conectado a PostgreSQL de producción      | Correcto            |
| `prisma migrate status`                          | Esquema actualizado |

Respuesta del health check:

```json
{
  "status": "ok",
  "message": "Tea-App API funcionando correctamente"
}
```

Respuesta del health check de base de datos:

```json
{
  "status": "ok",
  "database": "connected"
}
```

El catálogo respondió correctamente con dos registros solicitados y paginación, mostrando un total de 32 tés en la consulta realizada.

La comprobación de Prisma confirmó:

```text
7 migrations found in prisma/migrations

Database schema is up to date!
```

Estas comprobaciones verifican la disponibilidad de la API, la conexión con PostgreSQL y la sincronización del historial de migraciones en producción.

No constituyen por sí solas una prueba de carga, una auditoría de seguridad completa ni una prueba de recuperación ante desastres.

## 9. Seguridad y buenas prácticas

- No subir `.env`, `.env.supabase` ni otros archivos con secretos.
- Mantener `.env.example` sin valores reales.
- No compartir `JWT_SECRET`, contraseñas ni cadenas de conexión.
- No mostrar el contenido de la configuración de producción de Hostinger.
- No ejecutar migraciones contra producción sin revisión y copia de seguridad.
- No ejecutar seeds en bases de datos con información importante sin revisar previamente su comportamiento.
- Limitar CORS a los orígenes necesarios en producción.
- Utilizar HTTPS para la API publicada.
- Mantener las migraciones versionadas en Git.
- Evitar cambios manuales en la base de datos que no estén reflejados en Prisma.
- No realizar actualizaciones de dependencias en producción sin validación previa.

## 10. Despliegue en producción

### 10.1. Infraestructura

La API REST está desplegada en Hostinger y publicada mediante:

`https://api.aureapublishing.com`

La aplicación utiliza Node.js 20.20.2 y Prisma 6.19.0 en el entorno verificado.

La base de datos PostgreSQL de producción está alojada en Supabase.

### 10.2. Compilación y arranque

El proyecto define los siguientes scripts:

```bash
npm run build
```

Este comando genera Prisma Client y compila TypeScript.

Para iniciar la aplicación:

```bash
npm start
```

El comando de inicio ejecuta:

```bash
node dist/src/server.js
```

La aplicación escucha en `0.0.0.0` y utiliza el puerto definido por `PORT`, con `3000` como valor predeterminado.

Hostinger gestiona el proceso de despliegue y la versión activa de la aplicación.

### 10.3. Procedimiento de despliegue

Antes de publicar una nueva versión:

1. Comprobar que los cambios están integrados en la rama correspondiente.
2. Revisar `package.json`, `package-lock.json` y `prisma/schema.prisma`.
3. Validar el esquema Prisma.
4. Ejecutar las pruebas automatizadas.
5. Comprobar que las migraciones están versionadas y revisadas.
6. Verificar que existe una copia de seguridad reciente de la base de datos.
7. Desplegar la versión mediante el mecanismo configurado en Hostinger.
8. Comprobar la compilación y el arranque de la aplicación.
9. Verificar `/api/health` y `/api/health/db`.
10. Probar los endpoints principales de la API.
11. Consultar el estado de las migraciones cuando existan cambios de esquema.

No aplicar migraciones de producción sin haber revisado previamente su contenido y sus posibles efectos sobre los datos existentes.

### 10.4. Verificación posterior al despliegue

Después de publicar una versión, comprobar:

```bash
curl -i https://api.aureapublishing.com/api/health
```

```bash
curl -i https://api.aureapublishing.com/api/health/db
```

Y comprobar el catálogo:

```bash
curl -i "https://api.aureapublishing.com/api/teas?page=1&limit=2"
```

Si se han incorporado migraciones nuevas, consultar su estado mediante el procedimiento descrito en el apartado 7.1.

## 11. Recuperación ante incidencias

La recuperación debe distinguir entre problemas de aplicación y problemas de base de datos.

### 11.1. Fallo de la aplicación

Si una nueva versión provoca errores:

1. Revisar los registros de la aplicación en Hostinger.
2. Comprobar los errores de arranque y compilación.
3. Verificar la disponibilidad de la API y de PostgreSQL.
4. Si el problema está relacionado con la nueva versión, utilizar el procedimiento de recuperación de despliegues disponible en Hostinger para volver a una versión anterior compatible.
5. Repetir las comprobaciones de health check y endpoints.

Hostinger mantiene versiones de despliegue y un enlace `current` hacia la versión activa. No modificar manualmente ese enlace como procedimiento habitual de recuperación.

### 11.2. Fallo relacionado con la base de datos

Si una migración provoca un problema:

1. Detener nuevas operaciones de despliegue.
2. Identificar la migración responsable y revisar los registros.
3. Comprobar el estado real de la base de datos.
4. Evaluar la compatibilidad de la versión anterior de la API con el esquema actual.
5. Si es necesario recuperar datos, utilizar una copia de seguridad válida de PostgreSQL.
6. Verificar la integridad de la base de datos antes de restablecer el servicio.

No asumir que volver a una versión anterior del backend revierte automáticamente una migración.

Prisma no realiza una reversión automática de las migraciones aplicadas. Cualquier recuperación de esquema o datos debe planificarse expresamente y ejecutarse con las debidas precauciones.

El procedimiento de recuperación debe probarse antes de considerarse validado.

## 12. Mantenimiento

Mantener actualizados y sincronizados:

- `prisma/schema.prisma`
- `prisma/migrations/`
- `package.json`
- `package-lock.json`
- `.env.example`
- Este documento de configuración.

Cada modificación del esquema debe incluir su correspondiente migración versionada.

Las actualizaciones de Prisma deben realizarse de forma controlada, comprobando compatibilidad, generación de cliente, compilación y pruebas antes de desplegar.

---

**Estado de producción a 07/12/2026:** API desplegada en Hostinger, accesible mediante HTTPS y conectada a PostgreSQL en Supabase. Las siete migraciones versionadas están aplicadas y Prisma confirma que el esquema está actualizado.
