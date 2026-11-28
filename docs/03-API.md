# Entregable 3 — Especificación inicial de la API REST de Tea-App

**Versión:** revisión de alcance · **Fecha:** 26/11/2026
**Base URL local:** `http://localhost:3000`
**Prefijo:** `/api`
**Formato:** JSON · **Autenticación:** JWT Bearer

## 1. Convenciones generales

### Autenticación

Las rutas privadas reciben:

```http
Authorization: Bearer <token>
```

El token se emite al registrar o iniciar sesión y tiene una duración propuesta de 7 días (igual que el ejemplo del profesor). El backend debe verificar firma y expiración en cada petición privada.

### Respuestas y errores

Respuesta de error estándar:

```json
{
  "message": "Descripción breve del error",
  "details": []
}
```

Códigos habituales: `400` datos inválidos, `401` no autenticado/credenciales incorrectas, `403` sin permisos, `404` recurso inexistente, `409` conflicto (por ejemplo, email duplicado), `500` error interno.

Nunca se enviará `passwordHash` al cliente.

### Reglas de validación

- Email válido, normalizado a minúsculas.
- Nombre: mínimo 2 caracteres.
- Contraseña: mínimo 8 caracteres.
- IDs enteros positivos.
- Parámetros de filtros validados contra los códigos de `Benefit` y `TastingNote`.
- Enlaces de tienda: URL HTTP/HTTPS.
- Paginación: `page` desde 1 y `limit` limitado (propuesta: máximo 50).

## 2. Endpoints implementados: infraestructura y autenticación

El Sprint 1 implementa el backend base y conecta Angular. El registro será una funcionalidad de la web. Android se mantiene como frontend sin conexión al backend durante este sprint; no se implementa registro Android. La API de login y perfil autenticado quedará preparada para la integración posterior.

| Método | Ruta                     | Auth | Descripción                                                              |
| ------ | ------------------------ | ---: | ------------------------------------------------------------------------ |
| GET    | `/health`                |   No | Estado del servidor y conectividad básica.                               |
| POST   | `/api/auth/register`     |   No | Registrar usuario desde Angular/web.                                     |
| POST   | `/api/auth/login`        |   No | Iniciar sesión y obtener JWT.                                            |
| GET    | `/api/users/me`          |   Sí | Obtener perfil del usuario autenticado.                                  |
| PATCH  | `/api/users/me`          |   Sí | Actualizar nombre y/o email del usuario.                                 |
| PATCH  | `/api/users/me/password` |   Sí | Cambiar contraseña, si se mantiene dentro del alcance de cuenta del MVP. |

### POST `/api/auth/register`

Petición:

```json
{
  "name": "Jazmin",
  "email": "jazmin@example.com",
  "password": "password-segura"
}
```

Respuesta `201`:

```json
{
  "user": {
    "id": 1,
    "name": "Jazmin",
    "email": "jazmin@example.com",
    "createdAt": "2026-11-11T12:00:00.000Z"
  },
  "token": "<jwt>"
}
```

Errores: `400` validación, `409` email ya registrado.

### POST `/api/auth/login`

Petición:

```json
{
  "email": "jazmin@example.com",
  "password": "password-segura"
}
```

Respuesta `200`: mismo formato de `user` y `token` que el registro.
Error `401`: credenciales inválidas (mensaje genérico, sin revelar si el email existe).

### GET `/api/users/me`

Respuesta `200`:

```json
{
  "id": 1,
  "name": "Jazmin",
  "email": "jazmin@example.com",
  "createdAt": "2026-11-11T12:00:00.000Z"
}
```

## 3. Endpoints planificados: catálogo y recomendador

Los endpoints siguientes representan el diseño objetivo del catálogo. No deben considerarse disponibles hasta que existan sus rutas, controladores, servicios, validaciones y pruebas correspondientes.

| Método | Ruta                 | Auth | Descripción                          |
| ------ | -------------------- | ---: | ------------------------------------ |
| GET    | `/api/teas`          |   No | Listar tés con filtros y paginación. |
| GET    | `/api/teas/:id`      |   No | Obtener ficha completa de un té.     |
| GET    | `/api/infusions`     |   No | Listar infusiones.                   |
| GET    | `/api/infusions/:id` |   No | Obtener ficha de infusión.           |
| GET    | `/api/tea-types`     |   No | Listar tipos de té.                  |
| GET    | `/api/benefits`      |   No | Listar beneficios disponibles.       |
| GET    | `/api/tasting-notes` |   No | Listar notas de cata disponibles.    |

### Filtros de catálogo

Ejemplo:

```http
GET /api/teas?benefits=antioxidante,digestivo&notes=dulce,fresco&page=1&limit=20
```

Regla de búsqueda que conserva el comportamiento de la versión 1:

- Dentro de `benefits`, coincidencia OR: basta con que el té tenga uno de los beneficios seleccionados.
- Dentro de `notes`, coincidencia OR: basta con que tenga una de las notas seleccionadas.
- Entre los dos grupos, coincidencia AND: si se envían ambos, el té debe cumplir ambos grupos.
- Si no se envía un grupo, ese grupo no filtra.

Respuesta de lista propuesta:

```json
{
  "data": [
    {
      "id": 1,
      "name": "Té Sencha",
      "type": { "id": 1, "name": "Té Verde" },
      "benefits": ["antioxidante", "digestivo"],
      "tastingNotes": ["herbal-floral", "dulce", "umami", "fresco"]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "totalPages": 1
  }
}
```

La ficha `GET /api/teas/:id` añadirá descripción completa, preparaciones, herramientas recomendadas y enlaces de tiendas. La ficha de infusión incluirá `botanicalName`, `plantPart` y preparaciones con `method`, `temperature`, `time`, `quantity` y `waterVolumeMl`.

### Catálogos compartidos — TEA-95

Los catálogos de beneficios y notas de cata son comunes a tés e infusiones. La API devuelve los registros de `Benefit` y `TastingNote`; las asociaciones concretas se consultan dentro de cada ficha de té o infusión.

#### GET `/api/benefits`

No requiere autenticación ni parámetros.

Respuesta `200`:

```json
{
  "data": [
    {
      "id": 1,
      "code": "antioxidante",
      "label": "Antioxidante"
    }
  ]
}
```

Los registros se devuelven ordenados alfabéticamente por `label`.

#### GET `/api/tasting-notes`

No requiere autenticación ni parámetros.

Respuesta `200`:

```json
{
  "data": [
    {
      "id": 1,
      "code": "dulce",
      "label": "Dulce"
    }
  ]
}
```

Los registros se devuelven ordenados alfabéticamente por `label`.

#### Preparaciones

No se crea un endpoint independiente para las preparaciones. Se devuelven dentro de la ficha correspondiente:

- `GET /api/teas/:id`: incluye preparaciones, instrucciones y herramientas asociadas.
- `GET /api/infusions/:id`: incluye preparaciones, método, temperatura, tiempo, cantidad, volumen de agua e instrucciones.

Los campos de preparación conservan el modelo específico de cada tipo de producto. `waterVolumeMl` puede ser `null` en preparaciones de té; en las preparaciones de infusión tiene un valor numérico.

## 4. Datos del catálogo inicial de infusiones

El primer catálogo contiene Manzanilla, Menta, Rooibos, Hibisco, Tila, Melisa, Hinojo y Jengibre. Cada ficha incluye nombre botánico, parte vegetal, descripción, beneficios opcionales, notas de cata y al menos una preparación.

`GET /api/infusions/:id` devuelve, además de la ficha, las preparaciones con estos campos:

```json
{
  "name": "Infusión de frutos ligeramente machacados",
  "method": "Infusión",
  "temperature": "100 °C",
  "time": "15 minutos",
  "quantity": "1,5 g",
  "waterVolumeMl": 250
}
```

Los beneficios de tés e infusiones proceden del mismo catálogo `Benefit` y se devuelven con el mismo formato en ambas fichas. Las relaciones son muchos a muchos. Rooibos e hibisco se relacionan con `antioxidante` como etiqueta de compuestos antioxidantes, sin convertirlaen una promesa clínica. Salvia y Jengibre con Limón se relacionan con `digestivo` por sus usos tradicionales o ingredientes; la mezcla no se equipara a una preparación medicinal estandarizada.

## 5. Endpoints planificados: funcionalidades de usuario y tiendas

Todas las rutas de esta sección requieren JWT, salvo los listados públicos de tiendas.

| Método | Ruta                                   | Auth | Descripción                                     |
| ------ | -------------------------------------- | ---: | ----------------------------------------------- |
| GET    | `/api/favorites`                       |   Sí | Consultar favoritos de tés e infusiones.        |
| POST   | `/api/favorites/teas/:teaId`           |   Sí | Añadir té a favoritos.                          |
| DELETE | `/api/favorites/teas/:teaId`           |   Sí | Quitar té de favoritos.                         |
| POST   | `/api/favorites/infusions/:infusionId` |   Sí | Añadir infusión a favoritos.                    |
| DELETE | `/api/favorites/infusions/:infusionId` |   Sí | Quitar infusión de favoritos.                   |
| GET    | `/api/personal-teas`                   |   Sí | Listar los tés propios del usuario autenticado. |
| POST   | `/api/personal-teas`                   |   Sí | Crear un té propio.                             |
| GET    | `/api/personal-teas/:id`               |   Sí | Consultar un té propio del usuario.             |
| PATCH  | `/api/personal-teas/:id`               |   Sí | Modificar un té propio del usuario.             |
| DELETE | `/api/personal-teas/:id`               |   Sí | Eliminar un té propio del usuario.              |
| GET    | `/api/stores`                          |   No | Consultar las tres tiendas configuradas.        |
| GET    | `/api/teas/:id/stores`                 |   No | Consultar enlaces de compra de un té.           |
| GET    | `/api/infusions/:id/stores`            |   No | Consultar enlaces de compra de una infusión.    |

### POST `/api/personal-teas`

Petición:

```json
{
  "name": "Mi mezcla de noche",
  "description": "Mezcla personal de hierbas",
  "benefitCodes": ["digestivo"],
  "tastingNoteCodes": ["dulce", "hyf"],
  "preparations": [
    {
      "name": "Preparación principal",
      "temperature": "90 °C",
      "time": "5 minutos",
      "quantity": "2 gramos"
    }
  ]
}
```

El `userId` nunca se acepta desde el body: se obtiene del JWT. La API comprueba la propiedad del recurso en GET/PATCH/DELETE para evitar acceso a datos de otras cuentas.

### Favoritos

`GET /api/favorites` devuelve dos colecciones, por ejemplo:

```json
{
  "teas": [],
  "infusions": []
}
```

Se usan rutas diferenciadas para evitar enviar un `productType` ambiguo y para que la base de datos mantenga claves foráneas reales.

## 6. Endpoints administrativos no incluidos todavía

No se proponen operaciones CRUD públicas para administrar el catálogo general, beneficios, notas, preparaciones o tiendas. No se ha acordado todavía un rol de administrador ni un panel de administración para el MVP. Los datos iniciales se podrán cargar mediante un seed de Prisma y las asociaciones con tiendas se introducirán manualmente.

## 7. Seguridad mínima

- `bcrypt` para almacenar contraseñas como hash.
- JWT firmado con secreto en variables de entorno; nunca en el repositorio.
- `auth` middleware para rutas privadas.
- Zod para validar body, query y params.
- Rate limiting en login y registro.
- CORS limitado a los orígenes de desarrollo/producción conocidos (no dejar `*` en producción).
- Helmet y límite razonable del tamaño JSON.
- Respuestas sin hashes ni datos internos.
- Tests para registro duplicado, credenciales erróneas, token ausente/expirado y aislamiento de tés personales.

## 8. Decisiones pendientes

1. Confirmar campos del perfil (por ahora `name` y `email`).
2. Confirmar catálogo de infusiones.
3. Confirmar las tres tiendas.
4. Confirmar si el cambio de contraseña forma parte del MVP.
5. Definir la política de imágenes (rutas estáticas inicialmente o almacenamiento externo después).
6. Definir la caducidad definitiva del JWT y estrategia de almacenamiento del token en Angular/Android.

## Actualización del catálogo de infusiones (v2)

- `GET /api/infusions` y `GET /api/infusions/:id` deben filtrar por `isPublished=true`.
- La ficha puede devolver `category` y `safetyNotes`.
- Los filtros por beneficio y nota de cata mantienen la regla OR dentro de cada grupo y AND entre grupos.
- Las fichas con advertencias deben mostrar `safetyNotes` en el detalle.

## 9. Estado de implementación (26/11/2026)

La estructura de código revisada incluye actualmente controladores, rutas, esquemas, servicios y middleware para autenticación y usuarios:

- `src/controllers/auth.controller.ts`
- `src/controllers/users.controller.ts`
- `src/routes/auth.routes.ts`
- `src/routes/users.routes.ts`
- `src/schemas/auth.schema.ts`
- `src/services/auth.service.ts`
- `src/middlewares/auth.middleware.ts`
- `src/middlewares/error.middleware.ts`

Por tanto, la documentación de autenticación y perfil debe contrastarse con esos archivos antes de integrar el frontend. Las secciones de catálogo, favoritos, tés personales y tiendas se mantienen como planificación hasta verificar su implementación real.

### Entornos y URL base

- Desarrollo local: `http://localhost:3000` (si el servidor está configurado para ese puerto).
- Supabase no expone la API REST de Tea-App: es el PostgreSQL remoto utilizado por Prisma.
- La URL pública de la API para producción queda pendiente del despliegue.

### Contrato de errores

El middleware global centraliza los errores no gestionados. Los errores de validación y de negocio pueden tener tratamiento específico en los controladores. El contrato definitivo debe coincidir con las respuestas reales de `error.middleware.ts` y de cada controlador.

### Regla de actualización

Cada endpoint debe pasar de «planificado» a «implementado» únicamente cuando estén disponibles la ruta, el controlador/servicio correspondiente y una prueba que valide su comportamiento. No documentar ejemplos de respuesta como contrato definitivo si todavía son ejemplos de diseño.
