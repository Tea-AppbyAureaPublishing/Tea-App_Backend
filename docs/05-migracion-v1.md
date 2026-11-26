# Migración de Te-Ologia V1 a Tea-App

## Decisión

Te-Ologia V1 es el origen de datos único. La nueva web no tendrá una base de datos separada. Angular y Android consumirán la misma API y PostgreSQL.

## Orden seguro

1. Realizar un backup verificable de la base V1.
2. Aplicar el esquema objetivo en una instancia de desarrollo separada.
3. Migrar los registros originales de tipos y tés conservando identificadores y contenido.
4. Migrar/reconstruir las asociaciones revisadas de beneficios y verificar el total de 171.
5. Comprobar los 32 tés y sus relaciones antes de ejecutar el seed de infusiones.
6. Ejecutar el seed y verificar las 24 infusiones publicables.
7. Solo después de las pruebas, planificar el despliegue sobre el entorno compartido.

## Límite del paquete

No se ha incluido un dump de datos SQL de V1 ni una migración SQL de actualización automática porque los archivos disponibles para estaentrega contienen el esquema objetivo y el seed de catálogo, pero no un volcado completo y verificable de todas las filas originales. La migración de datos debe generarse a partir de la estructura real de la instancia V1, no inventarse.

## Entorno PostgreSQL de pruebas: Supabase (TEA-107)

### Objetivo

Se ha configurado Supabase como entorno PostgreSQL de pruebas para validar la conexión desde Node.js/Prisma y aplicar las migraciones versionadas sin sustituir la base de datos local de desarrollo.

### Configuración general

- Proyecto de pruebas: `tea-app-testing`.
- Región: West EU (Ireland).
- Motor: PostgreSQL.
- Versión de Prisma utilizada: 6.19.0.
- Tipo de conexión validado: Session Pooler.
- Puerto: 5432.

No incluir en este documento contraseñas, cadenas de conexión completas, tokens ni otros secretos.

### Variables de entorno

- `.env`: configuración de PostgreSQL local.
- `.env.supabase`: configuración de PostgreSQL de pruebas.
- `.env.example`: plantilla de variables sin secretos.

Las variables `DATABASE_URL` y `DIRECT_URL` se mantienen en los archivos de entorno. El archivo `.env.supabase` está excluido del control de versiones mediante la regla `.env.*` de `.gitignore`.

En `prisma/schema.prisma`, el datasource PostgreSQL utiliza `DATABASE_URL` y `DIRECT_URL`. La conexión directa no estuvo disponible desde el entorno de desarrollo por una limitación de IPv6; se validó el Session Pooler en modo sesión para ambas variables.

### Migraciones aplicadas en Supabase

Se aplicaron correctamente las siguientes migraciones:

1. `20261112200718_init`
2. `20261112203549_allow_optional_preparation_method`
3. `20261112204109_optional_preparation_water_volume`
4. `20261112204435_remove_preparation_water_volume_default`
5. `20261126130000_infusion_composition_catalog`

La comprobación posterior de estado devolvió:

`Database schema is up to date!`

### Pruebas realizadas

- `npx prisma validate` con la configuración local.
- `npx prisma validate` con la configuración de Supabase.
- Consulta de prueba `SELECT 1` mediante Prisma Client con la configuración de Supabase.
- `prisma migrate deploy` para aplicar las cinco migraciones.
- `prisma migrate status` para comprobar que no quedaban migraciones pendientes.
- Verificación de que `.env.supabase` está ignorado por Git.

### Procedimiento reproducible

Para ejecutar Prisma usando `.env.supabase` sin reemplazar el `.env` local, se utilizó:

```bash
DOTENV_CONFIG_PATH=.env.supabase node -r dotenv/config ./node_modules/prisma/build/index.js validate
```

Para aplicar migraciones ya versionadas en el entorno de pruebas:

```bash
DOTENV_CONFIG_PATH=.env.supabase node -r dotenv/config ./node_modules/prisma/build/index.js migrate deploy
```

Para comprobar el estado:

```bash
DOTENV_CONFIG_PATH=.env.supabase node -r dotenv/config ./node_modules/prisma/build/index.js migrate status
```

Antes de ejecutar cualquier comando destructivo o de seed, comprobar cuidadosamente el entorno activo y realizar una copia de seguridad cuando proceda.

## Estado de despliegue

Supabase queda documentado como entorno de pruebas. PostgreSQL local continúa siendo el entorno de desarrollo. El despliegue de la API en Hostinger y la configuración de producción siguen pendientes; esta documentación no implica que el backend ya esté publicado.
