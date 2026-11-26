# Entregable 1 — Diagrama entidad-relación (DER) de Tea-App

**Versión:** revisión de documentación · **Fecha:** 26/11/2026

## Alcance y decisiones de modelado

- `User` representa la cuenta de una persona.
- El catálogo público distingue `Tea` e `Infusion`, porque son categorías de producto diferentes y pueden evolucionar de forma independiente.
- Los beneficios y las notas de cata son catálogos normalizados y se relacionan con tés e infusiones mediante tablas intermedias.
- Un té puede tener varias preparaciones (por ejemplo, preparación principal y alternativa). Cada preparación puede recomendar varias herramientas.
- Los favoritos se separan en `TeaFavorite` e `InfusionFavorite`. Así evitamos una tabla polimórfica con referencias ambiguas.
- Los tés creados por un usuario viven en `PersonalTea`; no se publican ni se mezclan con el catálogo general.
- Las tres tiendas externas se representan mediante `Store`. Los enlaces concretos se guardan por producto en `TeaStoreListing` o `InfusionStoreListing`. La asociación y el enlace se gestionan manualmente en el MVP.
- Las imágenes se guardan como URL o ruta relativa (`imageUrl`), no como binarios en PostgreSQL.
- El esquema incluye el modelo objetivo del MVP completo. La implementación se hará por sprints.

## Diagrama

```mermaid
erDiagram
    USER ||--o{ TEA_FAVORITE : guarda
    TEA ||--o{ TEA_FAVORITE : recibe
    USER ||--o{ INFUSION_FAVORITE : guarda
    INFUSION ||--o{ INFUSION_FAVORITE : recibe

    USER ||--o{ PERSONAL_TEA : crea
    PERSONAL_TEA ||--o{ PERSONAL_TEA_BENEFIT : clasifica
    BENEFIT ||--o{ PERSONAL_TEA_BENEFIT : describe
    PERSONAL_TEA ||--o{ PERSONAL_TEA_TASTING_NOTE : caracteriza
    TASTING_NOTE ||--o{ PERSONAL_TEA_TASTING_NOTE : describe
    PERSONAL_TEA ||--o{ PERSONAL_TEA_PREPARATION : tiene

    TEA_TYPE ||--o{ TEA : clasifica
    TEA ||--o{ TEA_BENEFIT : tiene
    BENEFIT ||--o{ TEA_BENEFIT : describe
    TEA ||--o{ TEA_TASTING_NOTE : tiene
    TASTING_NOTE ||--o{ TEA_TASTING_NOTE : describe
    TEA ||--o{ PREPARATION : permite
    PREPARATION ||--o{ PREPARATION_TOOL_LINK : recomienda
    PREPARATION_TOOL ||--o{ PREPARATION_TOOL_LINK : aparece
    TEA ||--o{ TEA_STORE_LISTING : se_vende
    STORE ||--o{ TEA_STORE_LISTING : publica

    INFUSION ||--o{ INFUSION_BENEFIT : tiene
    BENEFIT ||--o{ INFUSION_BENEFIT : describe
    INFUSION ||--o{ INFUSION_TASTING_NOTE : tiene
    TASTING_NOTE ||--o{ INFUSION_TASTING_NOTE : describe
    INFUSION ||--o{ INFUSION_PREPARATION : permite
    INFUSION ||--o{ INFUSION_STORE_LISTING : se_vende
    STORE ||--o{ INFUSION_STORE_LISTING : publica

    USER {
      int id PK
      string name
      string email UK
      string passwordHash
      datetime createdAt
      datetime updatedAt
    }
    TEA_TYPE {
      int id PK
      string name UK
      string description
    }
    TEA {
      int id PK
      int teaTypeId FK
      string name UK
      string description
      string imageUrl
      datetime createdAt
      datetime updatedAt
    }
    BENEFIT {
      int id PK
      string name UK
      string label
    }
    TASTING_NOTE {
      int id PK
      string name UK
      string label
    }
    PREPARATION {
      int id PK
      int teaId FK
      string name
      string temperature
      string time
      string quantity
      string instructions
      boolean isPrimary
    }
    PREPARATION_TOOL {
      int id PK
      string name UK
      string description
    }
    STORE {
      int id PK
      string name UK
      string websiteUrl
      boolean isActive
    }
    TEA_STORE_LISTING {
      int id PK
      int teaId FK
      int storeId FK
      string productUrl
      decimal price
      string currency
      datetime checkedAt
    }
    INFUSION {
      int id PK
      string name UK
      string description
      string imageUrl
    }
    PERSONAL_TEA {
      int id PK
      int userId FK
      string name
      string description
      string imageUrl
    }
```

> Mermaid presenta las entidades y relaciones principales. Las tablas intermedias de beneficios, notas, herramientas y favoritos están desarrolladas íntegramente en `prisma/schema.prisma`.

## Catálogos recuperados de la versión 1

Los códigos siguientes aparecen en `js/teas-data.js` y deben conservarse al importar el catálogo. Las etiquetas son las que verá el usuario; el código es el valor estable que utilizarán API y relaciones.

**Tipos de té:** Té Verde, Té Blanco, Té Amarillo, Té Oolong, Té Negro, Té Oscuro y Té Pu-Erh.

**Beneficios (código → etiqueta):** `animo` → Estado de Ánimo; `mental` → Fatiga Mental; `gripe` → Congestión y Resfriado; `circulacion` → Circulación; `detox` → Detox; `antioxidante` → Antioxidante; `peso` → Control de Peso; `digestivo` → Sistema Digestivo; `energía` → Energía; `articular` → Inflamación Articular; `inmune` → Sistema Inmune.

**Notas de cata (código → etiqueta):** `hyf` → Herbal y Floral; `dulce` → Dulce; `afrutado` → Afrutado; `secos` → Frutos Secos; `umami`→ Umami y Marino; `fresco` → Fresco; `lacteo` → Lácteo; `terroso` → Terroso; `robusto` → Robusto; `madera` → Madera.

El ZIP revisado contiene **32 registros de té**. No se ha encontrado en esa versión un catálogo estructurado de infusiones; ese contenido debe definirse antes de importar datos de infusiones.

## Cardinalidades y reglas

| Relación | Cardinalidad | Regla |
|---|---:|---|
| User — PersonalTea | 1:N | Cada té personal pertenece a un único usuario. |
| User — TeaFavorite | 1:N | Un usuario puede guardar varios tés; no puede duplicar el mismo favorito. |
| User — InfusionFavorite | 1:N | Un usuario puede guardar varias infusiones; no puede duplicar el mismo favorito. |
| TeaType — Tea | 1:N | Cada té del catálogo tiene un tipo. |
| Tea — Benefit | N:M | Un té puede tener varios beneficios y viceversa. |
| Tea — TastingNote | N:M | Un té puede tener varias notas y viceversa. |
| Tea — Preparation | 1:N | Un té puede tener varias formas de preparación. |
| Preparation — PreparationTool | N:M | Una preparación puede recomendar varias herramientas. |
| Store — Tea / Infusion | N:M mediante listing | El enlace específico pertenece a la asociación producto-tienda. |

## Reglas de integridad que debe aplicar la API

1. Normalizar email a minúsculas y eliminar espacios antes de registrar o iniciar sesión.
2. Nunca devolver `passwordHash` en respuestas.
3. Un usuario solo puede consultar, editar o borrar sus propios `PersonalTea`.
4. Un favorito debe ser único por usuario y producto.
5. La API debe validar que un enlace de tienda sea una URL HTTP/HTTPS válida.
6. En MVP se cargarán tres tiendas como registros de `Store`; no se automatizará el scraping ni la sincronización de precios.
7. La búsqueda por beneficios y notas seguirá el comportamiento de la versión 1: OR dentro de cada grupo y AND entre grupos. Si no se envía un grupo, no restringe resultados.
8. Los textos de temperatura, tiempo y cantidad se conservan como texto porque los datos originales incluyen rangos y formatos variados(por ejemplo, `75 - 80 °C`, `1 - 2,5 minutos`, `5 - 6 gramos`).

## Actualización: catálogo inicial de infusiones

Se ha definido un catálogo consolidado de 24 infusiones publicables, fusionando duplicados previos y añadiendo nuevas variedades. El detalle de datos se encuentra en `docs/02-catalogo-infusiones.md`; la matriz completa de beneficios compartidos y las fuentes, en `docs/04-beneficios-y-asociaciones.md`.

Se añade el código `relajante` al catálogo `Benefit`. Las infusiones comparten los catálogos `Benefit` y `TastingNote` con los tés. `TeaBenefit` e `InfusionBenefit` implementan relaciones muchos a muchos independientes.

`Infusion` incorpora `botanicalName` y `plantPart`. `InfusionPreparation` incorpora `method` y `waterVolumeMl`. Los mismos campos `method` y `waterVolumeMl` se añaden a `Preparation` para mantener simetría entre tés e infusiones.

## Pendientes de validación del modelo

- Confirmar los nombres definitivos de las tres tiendas y sus dominios.
- Confirmar si los tés personales necesitan imagen en la primera entrega o si el campo puede quedarse opcional.
- Definir quién podrá crear/modificar el catálogo público. No se ha añadido un rol administrador porque todavía no está definido como requisito del MVP.

## Ampliación del catálogo de infusiones (v2)

`Infusion` incorpora `category`, `safetyNotes` e `isPublished`:
- `category` agrupa las fichas por familia editorial.
- `safetyNotes` almacena advertencias para mostrarlas en el detalle.
- `isPublished` permite mantener fichas pendientes sin mostrarlas en el catálogo público.

El catálogo y el estado de publicación deben verificarse contra `prisma/seed.ts` y la base de datos del entorno correspondiente. No debe asumirse que un registro heredado se elimina físicamente salvo que la migración o el seed actuales lo indiquen expresamente.

## Estado de sincronización con Prisma (26/11/2026)

`prisma/schema.prisma` es la fuente de verdad del modelo implementado. Este documento conserva decisiones de diseño y relaciones principales, pero no sustituye al esquema Prisma ni debe utilizarse para inferir campos que no estén definidos allí.

En la revisión de TEA-107 se añadió al datasource PostgreSQL la propiedad `directUrl = env("DIRECT_URL")`, manteniendo `url = env("DATABASE_URL")`. Este cambio afecta a la configuración de conexión de Prisma, no añade una entidad ni modifica por sí mismo las relaciones del DER.

También se validó el esquema con Prisma 6.19.0 en el entorno local y en la configuración de Supabase. Las migraciones aplicadas deben permanecer en `prisma/migrations/`; cualquier cambio estructural futuro debe actualizar conjuntamente `schema.prisma`, la migración correspondiente y este documento.

### Cambios de preparación que deben reflejarse

- `Preparation.method` es opcional.
- `Preparation.waterVolumeMl` no debe documentarse con un valor por defecto antiguo: la migración `20261112204435_remove_preparation_water_volume_default` eliminó ese default.
- La composición de infusiones forma parte de la migración `20261126130000_infusion_composition_catalog`. Para los nombres y cardinalidades exactos de sus modelos, consultar `prisma/schema.prisma`.

Antes de publicar una nueva versión del DER, contrastar el diagrama y la lista de atributos con el esquema completo actual. La representación Mermaid de este documento es una vista resumida, no una exportación automática del modelo.
