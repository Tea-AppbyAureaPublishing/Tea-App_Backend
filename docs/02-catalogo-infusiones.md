# Catálogo de infusiones — Tea-App

**Versión:** 4.0 · **Fichas publicables:** 29 · **Fuente de datos:** Excel de investigación v2.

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

1. Aplicar la migración con `npx prisma migrate dev`.
2. Regenerar Prisma Client con `npx prisma generate`.
3. Ejecutar `npm run db:seed`.
4. Verificar en Prisma Studio que hay 29 infusiones publicadas y sus relaciones.

## Fuente

`tea_app_29_infusiones_investigacion_beneficios_cata_preparacion_v2.xlsx`, hojas `Fichas de infusiones`, `Catálogo composición`, `Catálogo propiedades` y `Catálogo notas de cata`.
