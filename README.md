# Tea-App — base de datos PostgreSQL (v7)

Este paquete convierte el modelo acordado para Tea-App en un proyecto ejecutable de Prisma + PostgreSQL. La web Angular y Android consumirán la misma API; ninguna aplicación cliente se conecta directamente a PostgreSQL.

## Qué incluye

- `prisma/schema.prisma`: modelo relacional acordado, con usuarios, catálogo de tés, beneficios, notas de cata, preparaciones, infusiones, favoritos, tés personales y tiendas.
- `prisma/seed.ts`: catálogo compartido de 18 beneficios, notas de cata, asignaciones de los 32 tés de Te-Ologia V1 (171 relaciones) y catálogo de 24 infusiones publicables.
- `docs/`: DER, catálogo de infusiones, auditoría de beneficios y especificación de API procedentes de la revisión v6.
- `docker-compose.yml`: PostgreSQL 16 local persistente.
- `package.json`: dependencias y comandos Prisma 6.19.

## Importante: preservar Te-Ologia V1

El seed **no crea los 32 registros de tés**: presupone que los registros originales de Te-Ologia V1 ya están importados en `teas` y que sus tipos están en `tea_types`. Comprueba que estén los 32 nombres esperados y aborta si falta alguno. Después sincroniza las 171 asociaciones de beneficios revisadas.

Este paquete no contiene un volcado SQL completo de los registros originales de Te-Ologia V1. Por tanto, no se debe interpretar como una copia ya poblada de V1 ni ejecutar sobre una base de datos que contenga datos importantes sin copia de seguridad y una migración de datos revisada.

El seed sincroniza dentro de una transacción las asociaciones de beneficios de esos 32 tés y las asociaciones/notas/preparaciones de las 24 infusiones del catálogo. Si encuentra un registro antiguo llamado `Poleo Menta`, lo conserva pero lo marca como no publicable; no lo elimina.

## Puesta en marcha en desarrollo

1. Copia `.env.example` como `.env` y cambia la contraseña.
2. Instala Docker Desktop y arranca PostgreSQL:

   ```bash
   docker compose up -d postgres
   ```

3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Valida el esquema y genera el cliente:

   ```bash
   npx prisma validate
   npx prisma generate
   ```

5. **Antes de crear la migración inicial**, decide si esta instancia es una base vacía o si vas a migrar la estructura existente de Te-Ologia V1. No ejecutes `migrate dev` directamente contra la base V1 original. Para una base nueva y vacía:

   ```bash
   npx prisma migrate dev --name init_tea_app
   ```

6. Importa/migra los datos originales de Te-Ologia V1 al esquema nuevo, respetando tipos, IDs y relaciones. Verifica los 32 tés antes del seed.
7. Cuando la importación esté validada:

   ```bash
   npx prisma db seed
   ```

8. Comprueba los datos con:

   ```bash
   npx prisma studio
   ```

## Comprobaciones tras la importación

- 32 registros en `teas`.
- 171 relaciones en `tea_benefits` para esos 32 tés.
- 24 infusiones publicables en `infusions`.
- Relaciones de beneficios y notas de cata presentes en las tablas intermedias.
- Preparación principal para cada infusión que tenga preparación definida.
- `Poleo Menta`, si existe como registro heredado, no debe estar publicado.

## Arquitectura

`Angular (web) ─┐`

`              ├── API Node.js/Express ── Prisma ── PostgreSQL (esta única BD)`

`Android ──────┘`

Android se conecta a la API en el sprint en que esté prevista su integración con backend. No se crean bases de datos independientes para web y Android.


## Catálogo de infusiones (actualización 2026-11-26)

El seed carga 29 fichas de infusiones desde el catálogo de investigación v2, reutilizando los catálogos compartidos `Benefit` y `TastingNote` con los tés. La composición de mezcla usa `CompositionComponent` + `InfusionComposition`, y las partes vegetales se guardan en `Infusion.plantParts`. Ejecuta primero `npx prisma migrate dev` y después `npm run db:seed`.
