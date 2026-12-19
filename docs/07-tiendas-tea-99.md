# TEA-99 — tiendas de los 32 tés

## Fuente de datos

La importación se ha preparado a partir de `TEA99_96_Relaciones_Validadas_2026-12-15.xlsx`, hoja `Matriz_32x3`, complementando precio, formato, disponibilidad y envío con `Fichas_encontradas` y `Nuevas_fichas_15dic`.

- 32 tés del catálogo.
- 3 relaciones por té.
- 96 relaciones té-tienda.
- 50 tiendas distintas en total (una tienda puede vender varios tés).
- La unicidad se aplica por pareja `teaId + storeId`, no globalmente.

Los datos comerciales no documentados en las hojas de detalle se conservan como `null`; no se inventan precios ni formatos. `validationNote` conserva el estado/notas de la matriz de origen. `checkedAt` representa la fecha de comprobación indicada en el Excel (15-12-2026), no una garantía de stock futuro.

## Campos añadidos a `TeaStoreListing`

- `productName`: nombre comercial del producto.
- `quantity`: formato/peso publicado.
- `availabilityNote`: observación de disponibilidad.
- `shippingInfo`: información de entrega a España.
- `validationNote`: nota de validación procedente de la matriz.

`price` y `currency` mantienen el precio numérico y la moneda cuando se han podido recuperar como importe EUR.

## Importación

1. Aplicar migraciones:
   `npm run db:migrate:deploy`
2. Generar Prisma Client:
   `npm run prisma:generate`
3. Importar o actualizar las relaciones:
   `npm run db:seed:tea-stores`

El script no elimina ni recrea el catálogo. Hace upsert de tiendas y relaciones, comprueba que existen los 32 tés y aborta si detecta un número inesperado de relaciones o duplicados.

## API

El detalle de un té devuelve `stores` con nombre de tienda, web, nombre del producto, URL directa, precio, moneda, formato, disponibilidad, envío, nota de validación y fecha de comprobación.

La lista paginada del catálogo no incorpora estos datos comerciales; se mantienen en el detalle para evitar cargar información innecesaria en cada tarjeta.
