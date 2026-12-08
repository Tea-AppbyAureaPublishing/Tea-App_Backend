# Entregable 3 — Especificación de la API REST de Tea-App

**Versión:** Integración y validación Android  
**Fecha de actualización:** 08/12/2026
**Base URL local:** `http://localhost:3000`  
**Base URL producción:** `https://api.aureapublishing.com`  
**Prefijo de API:** `/api`  
**Formato de intercambio:** JSON  
**Autenticación:** JWT Bearer

---

## 1. Información general

Tea-App utiliza una API REST desarrollada con Node.js y TypeScript, conectada a PostgreSQL mediante Prisma.

La API proporciona los servicios necesarios para consultar el catálogo de tés, acceder a sus fichas, consultar los catálogos compartidos y gestionar las funcionalidades de usuario previstas para el MVP.

La aplicación Android consume los endpoints mediante Retrofit y utiliza Room para conservar información del catálogo localmente.

### 1.1. Entornos

| Entorno          | URL                               |
| ---------------- | --------------------------------- |
| Desarrollo local | `http://localhost:3000`           |
| Producción       | `https://api.aureapublishing.com` |

Supabase proporciona la instancia PostgreSQL utilizada por Prisma. No constituye la API REST de Tea-App.

### 1.2. Convenciones generales

- Las respuestas y peticiones utilizan JSON.
- Las rutas se organizan bajo el prefijo `/api`, salvo las rutas de infraestructura que se indiquen expresamente.
- Los identificadores de recursos son enteros.
- Los parámetros de paginación comienzan en la página 1.
- Las contraseñas nunca se devuelven al cliente.
- Los endpoints privados requieren autenticación mediante JWT.

---

## 2. Autenticación y respuestas

### 2.1. Autenticación JWT

Las rutas privadas reciben el token mediante la cabecera:

```http
Authorization: Bearer <token>
```

El token se obtiene al registrar una cuenta o iniciar sesión.

El middleware de autenticación comprueba la presencia del token, su validez y la información necesaria para identificar al usuario.

Las rutas privadas no deben aceptar un `userId` proporcionado libremente por el cliente cuando este pueda obtenerse de la identidad autenticada.

### 2.2. Formato de errores

El middleware global centraliza los errores de la aplicación.

Ejemplo de respuesta:

```json
{
  "message": "Descripción del error",
  "details": []
}
```

Los principales códigos HTTP utilizados son:

| Código | Significado                              |
| ------ | ---------------------------------------- |
| `200`  | Petición procesada correctamente.        |
| `201`  | Recurso creado correctamente.            |
| `400`  | Datos o parámetros no válidos.           |
| `401`  | Usuario no autenticado o token inválido. |
| `403`  | Acceso no permitido.                     |
| `404`  | Recurso inexistente.                     |
| `409`  | Conflicto, como un email duplicado.      |
| `500`  | Error interno del servidor.              |

El formato concreto puede variar según el controlador y el tipo de error.

### 2.3. Reglas de validación

- Email válido y normalizado.
- Nombre de usuario con un mínimo de dos caracteres.
- Contraseña con un mínimo de ocho caracteres.
- Identificadores enteros positivos.
- Parámetros de filtros contrastados con los códigos de beneficios y notas de cata.
- Enlaces externos mediante URL HTTP o HTTPS.
- Paginación con `page` desde 1 y un límite máximo de 50 resultados.

---

## 3. Infraestructura y autenticación

### 3.1. Endpoints

| Método | Ruta                 | Autenticación | Descripción                      |
| ------ | -------------------- | ------------- | -------------------------------- |
| GET    | `/api/health`        | No            | Comprobar el estado de la API.   |
| POST   | `/api/auth/register` | No            | Registrar una cuenta.            |
| POST   | `/api/auth/login`    | No            | Iniciar sesión y obtener JWT.    |
| GET    | `/api/users/me`      | Sí            | Consultar el perfil autenticado. |

### 3.2. Registro

**POST `/api/auth/register`**

Ejemplo de petición:

```json
{
  "name": "Jazmin",
  "email": "jazmin@example.com",
  "password": "password-segura"
}
```

La respuesta incluye los datos públicos del usuario y el token de autenticación.

### 3.3. Inicio de sesión

**POST `/api/auth/login`**

Ejemplo de petición:

```json
{
  "email": "jazmin@example.com",
  "password": "password-segura"
}
```

La respuesta `200` contiene los datos públicos del usuario y el JWT.

Las credenciales incorrectas producen una respuesta `401`.

### 3.4. Perfil autenticado

**GET `/api/users/me`**

Requiere JWT.

Devuelve la información del usuario asociado al token, sin exponer información interna como el hash de la contraseña.

---

## 4. Favoritos

Los favoritos requieren una sesión autenticada. El usuario se identifica exclusivamente mediante el JWT; el cliente no envía ni puede elegir el `userId`.

La API reúne los tés y las infusiones en una única colección, aunque internamente se mantienen sus relaciones independientes (`TeaFavorite` e `InfusionFavorite`). Los tés personales no forman parte de esta funcionalidad.

### 4.1. Endpoints

| Método | Ruta | Autenticación | Descripción |
| ------ | ---- | ------------- | ----------- |
| GET | `/api/favorites` | Sí | Consultar todos los favoritos del usuario. |
| POST | `/api/favorites` | Sí | Añadir un té o una infusión a favoritos. |
| DELETE | `/api/favorites/:type/:id` | Sí | Quitar un elemento de favoritos sin eliminarlo del catálogo. |

El parámetro `type` admite exclusivamente `tea` o `infusion`.

### 4.2. Consultar favoritos

**GET `/api/favorites`**

Devuelve una única lista que puede contener ambos tipos de elementos. La colección se ordena por fecha de incorporación, de más reciente a más antigua.

Ejemplo de respuesta:

```json
{
  "data": [
    {
      "id": 12,
      "type": "tea",
      "name": "Té Assam",
      "description": "Descripción del té",
      "teaType": {
        "id": 1,
        "name": "Té Negro"
      },
      "createdAt": "2026-12-07T10:00:00.000Z"
    },
    {
      "id": 4,
      "type": "infusion",
      "name": "Manzanilla",
      "description": "Descripción de la infusión",
      "botanicalName": "Matricaria chamomilla",
      "plantParts": ["Flores"],
      "safetyNotes": null,
      "createdAt": "2026-12-07T09:00:00.000Z"
    }
  ]
}
```

Los campos específicos dependen del tipo: los tés incluyen `teaType`; las infusiones incluyen `botanicalName`, `plantParts` y `safetyNotes`.

### 4.3. Añadir un favorito

**POST `/api/favorites`**

Petición para añadir un té:

```json
{
  "type": "tea",
  "itemId": 12
}
```

Petición para añadir una infusión:

```json
{
  "type": "infusion",
  "itemId": 4
}
```

- Devuelve `201` cuando se crea la relación de favorito.
- Devuelve `200` si el elemento ya estaba guardado. La operación es idempotente y no genera duplicados.
- Devuelve `400` si el tipo o el identificador no son válidos.
- Devuelve `404` si el té o la infusión no existe.

### 4.4. Eliminar un favorito

**DELETE `/api/favorites/:type/:id`**

Ejemplos:

```http
DELETE /api/favorites/tea/12
DELETE /api/favorites/infusion/4
```

La operación elimina únicamente la relación entre el usuario y el elemento. **No elimina el té ni la infusión del catálogo.**

La respuesta es `200`, tanto si se ha eliminado una relación como si el elemento ya no estaba en favoritos. El campo `data.deleted` indica si se eliminó una relación (`true`) o no existía (`false`).

Todas las rutas de favoritos devuelven `401` si falta el JWT o no es válido.

---

## 5. Catálogo de tés

Los endpoints del catálogo se encuentran implementados y desplegados en producción. Su funcionamiento se ha comprobado durante la integración de Android correspondiente a TEA-96.

### 5.1. Endpoints disponibles

| Método | Ruta            | Autenticación | Estado                 |
| ------ | --------------- | ------------- | ---------------------- |
| GET    | `/api/teas`     | No            | Implementado y probado |
| GET    | `/api/teas/:id` | No            | Implementado y probado |

### 5.2. Listado de tés

**GET `/api/teas`**

Devuelve el catálogo de tés con paginación y parámetros de búsqueda y filtrado.

Parámetros disponibles:

| Parámetro  | Tipo   | Descripción                                                 |
| ---------- | ------ | ----------------------------------------------------------- |
| `page`     | number | Página solicitada.                                          |
| `limit`    | number | Número de resultados por página.                            |
| `search`   | string | Búsqueda por nombre.                                        |
| `benefits` | string | Filtrado por códigos de beneficios.                         |
| `notes`    | string | Filtrado por códigos de notas de cata.                      |
| `types`    | string | Filtrado por tipo de té.                                    |
| `sort`     | string | Orden alfabético ascendente o descendente (`asc` / `desc`). |

Ejemplo:

```http
GET /api/teas?page=1&limit=20
```

Ejemplo de respuesta:

```json
{
  "data": [
    {
      "id": 86,
      "name": "Té Assam",
      "description": "Descripción del té",
      "type": {
        "id": 1,
        "name": "Té Negro"
      },
      "benefits": [],
      "tastingNotes": [],
      "preparations": []
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 32,
    "totalPages": 2
  }
}
```

El ejemplo representa la estructura general de la respuesta; los valores concretos dependen de los datos almacenados.

### 5.3. Búsqueda y filtros

La API permite combinar distintos criterios de consulta.

Ejemplos:

```http
GET /api/teas?search=Assam
GET /api/teas?benefits=energia
GET /api/teas?notes=dulce
GET /api/teas?types=Té%20Negro
GET /api/teas?benefits=energia&notes=dulce&sort=desc
```

Las reglas de filtrado son:

- Dentro del grupo de beneficios, se aplica coincidencia OR.
- Dentro del grupo de notas de cata, se aplica coincidencia OR.
- Entre los grupos de beneficios y notas, se aplica coincidencia AND.
- Los grupos que no se envían no aplican restricciones.

Los parámetros de búsqueda y filtrado pueden combinarse.

### 5.4. Detalle de un té

**GET `/api/teas/:id`**

Devuelve la ficha completa de un té.

Incluye los datos generales, tipo, beneficios, notas de cata y preparaciones. También puede contener herramientas y tiendas asociadas cuando existan datos relacionados.

Ejemplo:

```http
GET /api/teas/86
```

Los campos opcionales pueden devolver `null` o colecciones vacías cuando no exista información asociada.

---

## 6. Catálogos compartidos

Los beneficios y las notas de cata son catálogos comunes a los tés y las infusiones.

### 6.1. Endpoints

| Método | Ruta                 | Autenticación | Estado                 |
| ------ | -------------------- | ------------- | ---------------------- |
| GET    | `/api/benefits`      | No            | Implementado y probado |
| GET    | `/api/tasting-notes` | No            | Implementado y probado |

### 6.2. Beneficios

**GET `/api/benefits`**

Devuelve los beneficios disponibles.

Ejemplo de respuesta:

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

### 6.3. Notas de cata

**GET `/api/tasting-notes`**

Devuelve las notas de cata disponibles.

Ejemplo de respuesta:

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

Ambos catálogos se devuelven ordenados alfabéticamente por `label`.

Las asociaciones específicas se consultan dentro de las fichas de cada producto.

---

## 7. Registros personales

Los registros personales permiten a cada usuario gestionar sus propios tés e infusiones, independientemente del catálogo público.

Estos registros son privados: cada operación utiliza la identidad obtenida del JWT y solo permite consultar, modificar o eliminar los elementos pertenecientes al usuario autenticado.

Los tipos admitidos son:

- `TEA`: té.
- `INFUSION`: infusión.

Los registros personales no se incorporan al catálogo público ni a la lista de favoritos.

### 7.1. Endpoints

Todas las rutas requieren autenticación JWT.

| Método | Ruta | Autenticación | Descripción |
| ------ | ---- | ------------- | ----------- |
| GET | `/api/personal-teas` | Sí | Listar los registros personales del usuario. |
| GET | `/api/personal-teas/:id` | Sí | Consultar un registro personal. |
| POST | `/api/personal-teas` | Sí | Crear un registro personal. |
| PATCH | `/api/personal-teas/:id` | Sí | Actualizar un registro personal. |
| DELETE | `/api/personal-teas/:id` | Sí | Eliminar un registro personal. |

### 7.2. Estructura de los datos

Los campos admitidos para crear un registro son:

| Campo | Tipo | Obligatorio | Descripción |
| ----- | ---- | ----------- | ----------- |
| `name` | string | Sí | Nombre del té o la infusión. Entre 2 y 150 caracteres. |
| `type` | string | Sí | Tipo de registro: `TEA` o `INFUSION`. |
| `description` | string o null | No | Descripción del registro. |
| `benefitIds` | number[] | No | Identificadores de beneficios asociados. |
| `tastingNoteIds` | number[] | No | Identificadores de notas de cata asociadas. |
| `preparations` | array | No | Métodos y datos de preparación. |

Cada elemento de `preparations` admite los siguientes campos:

| Campo | Tipo | Obligatorio | Descripción |
| ----- | ---- | ----------- | ----------- |
| `name` | string | No | Nombre de la preparación. Máximo 120 caracteres. |
| `method` | string o null | No | Método de preparación. |
| `temperature` | string o null | No | Temperatura del agua. |
| `time` | string o null | No | Tiempo de preparación. |
| `quantity` | string o null | No | Cantidad utilizada. |
| `instructions` | string o null | No | Instrucciones adicionales. |

Los identificadores de beneficios y notas de cata deben existir en sus respectivos catálogos. No se admiten identificadores repetidos dentro de cada lista.

### 7.3. Listar registros personales

**GET `/api/personal-teas`**

Devuelve todos los registros personales pertenecientes al usuario autenticado, ordenados por fecha de actualización descendente.

Ejemplo de respuesta:

```json
{
  "data": [
    {
      "id": 1,
      "userId": 10,
      "name": "Mi té verde",
      "type": "TEA",
      "description": "Té verde de uso personal",
      "benefits": [],
      "tastingNotes": [],
      "preparations": []
    }
  ]
}
```

Las colecciones de beneficios, notas de cata y preparaciones contienen las relaciones y los datos asociados disponibles para cada registro.

### 7.4. Consultar un registro

**GET `/api/personal-teas/:id`**

Devuelve un registro personal concreto, incluyendo sus beneficios, notas de cata y preparaciones.

Ejemplo:

```http
GET /api/personal-teas/1
```

La respuesta contiene el registro dentro de `data`.

- Devuelve `404` si el registro no existe o no pertenece al usuario autenticado.
- Devuelve `401` si falta el JWT o no es válido.

### 7.5. Crear un registro personal

**POST `/api/personal-teas`**

Ejemplo de petición:

```json
{
  "name": "Mi manzanilla",
  "type": "INFUSION",
  "description": "Infusión para tomar por la noche",
  "benefitIds": [1, 2],
  "tastingNoteIds": [3],
  "preparations": [
    {
      "name": "Preparación habitual",
      "method": "Infusión",
      "temperature": "90 °C",
      "time": "5 minutos",
      "quantity": "2 gramos",
      "instructions": "Dejar reposar antes de servir"
    }
  ]
}
```

La respuesta `201` incluye un mensaje de confirmación y el registro creado dentro de `data`.

Validaciones y errores:

- `400`: datos no válidos, tipo no admitido o identificadores de beneficios o notas inexistentes.
- `401`: usuario no autenticado.
- `409`: ya existe un registro del mismo tipo y nombre para ese usuario.

La combinación de usuario, nombre y tipo debe ser única. Se permite que un mismo usuario tenga un té y una infusión con el mismo nombre.

### 7.6. Actualizar un registro personal

**PATCH `/api/personal-teas/:id`**

Permite modificar parcialmente los datos de un registro.

Ejemplo de petición:

```json
{
  "name": "Mi manzanilla especial",
  "description": "Descripción actualizada",
  "preparations": [
    {
      "name": "Preparación nueva",
      "method": "Infusión",
      "temperature": "85 °C",
      "time": "4 minutos"
    }
  ]
}
```

Todos los campos son opcionales, pero debe enviarse al menos uno.

Comportamiento de las relaciones:

- Si se envía `benefitIds`, se sustituyen los beneficios anteriores por los identificadores recibidos.
- Si se envía `tastingNoteIds`, se sustituyen las notas de cata anteriores.
- Si se envía `preparations`, se sustituyen las preparaciones anteriores por la lista recibida.
- Si no se envía alguno de estos campos, sus relaciones actuales se conservan.

La respuesta `200` incluye un mensaje de confirmación y el registro actualizado dentro de `data`.

Errores principales:

- `400`: datos no válidos o petición vacía.
- `401`: usuario no autenticado.
- `404`: registro inexistente o perteneciente a otro usuario.
- `409`: conflicto con otro registro del mismo tipo y nombre.

### 7.7. Eliminar un registro personal

**DELETE `/api/personal-teas/:id`**

Ejemplo:

```http
DELETE /api/personal-teas/1
```

Elimina el registro personal y sus relaciones asociadas.

La respuesta `200` confirma la operación:

```json
{
  "message": "Registro personal eliminado correctamente",
  "data": {
    "deleted": true
  }
}
```

Devuelve `404` si el registro no existe o no pertenece al usuario autenticado.

### 7.8. Seguridad y privacidad

- Todas las operaciones requieren JWT.
- El usuario se identifica mediante el token; el cliente no envía ni selecciona el `userId`.
- Las consultas y modificaciones se limitan al propietario del registro.
- No se permite consultar, modificar ni eliminar registros personales de otros usuarios.
- Las operaciones de creación y actualización utilizan transacciones para mantener la integridad de los datos.
