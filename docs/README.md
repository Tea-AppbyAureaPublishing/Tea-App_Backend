# Documentación del backend Tea-App

| Documento | Contenido |
|---|---|
| [01-DER.md](01-DER.md) | Modelo entidad-relación y decisiones de modelado |
| [02-catalogo-infusiones.md](02-catalogo-infusiones.md) | Catálogo, composición y preparación de infusiones |
| [03-API.md](03-API.md) | Contrato de API y estado de implementación |
| [04-beneficios-y-asociaciones.md](04-beneficios-y-asociaciones.md) | Auditoría de beneficios y relaciones |
| [05-migracion-v1.md](05-migracion-v1.md) | Migración de datos y validación de Supabase |
| [06-configuracion-entornos.md](06-configuracion-entornos.md) | Desarrollo local, pruebas y preparación de producción |

## Fuentes de verdad

- Modelo de datos: `prisma/schema.prisma`.
- Historial de cambios: `prisma/migrations/`.
- Datos iniciales: `prisma/seed.ts`.
- Contrato implementado: rutas, controladores, esquemas, servicios y pruebas de `src/`.

Cuando la documentación y el código no coincidan, verificar primero la implementación y actualizar el documento correspondiente. Las secciones marcadas como planificadas no representan endpoints ya disponibles.
