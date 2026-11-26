# Catálogo de infusiones — Tea-App

**Versión:** revisión de documentación · **Fecha:** 26/11/2026 · **Fuente de datos:** Excel de investigación v2.

## Fichas incluidas

- Cáscara de limón granulado
- Cáscara de naranja
- Infusión de cúrcuma e hinojos
- Infusión de frutas del bosque
- Infusión de frutas granada, fresa y limón
- Infusión de frutas manzana turca
- Infusión de frutas marco polo / hawai cóctel
- Infusión de frutas, fresas y nata
- Infusión de frutas, pera y canela
- Infusión de jengibre y limón
- Infusión de mango y jengibre
- Infusión de piña colada
- Infusión de sandía y menta
- Infusión de vainilla y crema
- Infusión gran dama con frambuesa
- Rooibos choco-menta
- Rooibos Granada
- Rooibos naranja y eucalipto
- Rooibos original
- Rooibos original puro verde
- Rooibos a la fresa
- Rooibos a la naranja
- Rooibos aloe vera
- Rooibos brownie
- Rooibos caramelo
- Rooibos esplendor de Al-Andalus
- Rooibos frambuesa
- Rooibos Hot Chocolat
- Rooibos Kalahari

## Modelo de datos

- `Infusion`: ficha de la infusión.
- `CompositionComponent`: catálogo reutilizable de componentes de composición (65 entradas en la fuente).
- `InfusionComposition`: relación muchos a muchos entre fichas y componentes.
- `Infusion.plantParts`: etiquetas de partes vegetales declaradas en la ficha. No se almacenan nombres científicos en las nuevas fichas.
- `Benefit` / `InfusionBenefit`: reutilizan el mismo catálogo de propiedades que los tés.
- `TastingNote` / `InfusionTastingNote`: reutilizan el mismo catálogo sensorial que los tés.
- `InfusionPreparation`: preparación con método, cantidad, volumen de agua, temperatura y tiempo.

## Criterios

- Las composiciones se importan tal como aparecen en la hoja `Fichas de infusiones`.
- Las partes vegetales se conservan como etiquetas de la ficha. La fuente no desglosa siempre qué parte corresponde a cada componente individual, por lo que no se inventan asignaciones por ingrediente.
- Beneficios y notas de cata se relacionan mediante catálogos compartidos.
- Las preparaciones conservan los valores indicados en la hoja. Son orientativas y no deben interpretarse como posología terapéutica.
- El seed despublica las fichas heredadas que ya no pertenecen al catálogo vigente, sin borrar sus registros.

## Importación

1. Comprobar que se está utilizando el entorno correcto.
2. En desarrollo local, aplicar las migraciones con `npx prisma migrate dev` cuando corresponda.
3. En un entorno compartido o de pruebas, aplicar migraciones versionadas con `npx prisma migrate deploy`.
4. Regenerar Prisma Client con `npx prisma generate`.
5. Ejecutar `npm run db:seed` únicamente cuando se haya confirmado que el seed es adecuado para esa base de datos.
6. Verificar en Prisma Studio el número de fichas publicadas y sus relaciones, contrastándolo con el catálogo vigente.

## Fuente

`tea_app_29_infusiones_investigacion_beneficios_cata_preparacion_v2.xlsx`, hojas `Fichas de infusiones`, `Catálogo composición`, `Catálogo propiedades` y `Catálogo notas de cata`.

## Nota de coherencia del catálogo (26/11/2026)

Este documento contiene la relación de 29 fichas extraída del Excel de investigación v2. Otros documentos y versiones anteriores mencionan catálogos de 24 infusiones o un catálogo inicial de ocho infusiones. Esas cifras corresponden a cortes distintos del trabajo y no deben mezclarse.

Para conocer el catálogo realmente cargado en una base de datos, comprobar `prisma/seed.ts` y consultar la tabla `infusions` en el entorno elegido. La cantidad de fichas publicables debe expresarse como un dato verificado en esa fecha, no como una constante de la arquitectura.

El modelo de composición se incorporó mediante la migración `20261126130000_infusion_composition_catalog`. La estructura exacta de modelos, campos y relaciones debe consultarse en `prisma/schema.prisma`.

## Precaución sobre datos de preparación

Los valores de temperatura, tiempo, cantidad y volumen son datos descriptivos de preparación. No deben presentarse como dosis ni como recomendaciones médicas. Las advertencias de seguridad (`safetyNotes`, cuando estén definidas para una ficha) deben conservarse y mostrarse en el detalle correspondiente.

## Fuente de verdad

- Estructura: `prisma/schema.prisma`.
- Datos iniciales: `prisma/seed.ts`.
- Historial de cambios: `prisma/migrations/`.
- Fuente documental de investigación: el Excel indicado en el apartado «Fuente».
