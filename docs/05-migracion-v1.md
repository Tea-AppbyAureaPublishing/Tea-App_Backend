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

No se ha incluido un dump de datos SQL de V1 ni una migración SQL de actualización automática porque los archivos disponibles para esta entrega contienen el esquema objetivo y el seed de catálogo, pero no un volcado completo y verificable de todas las filas originales. La migración de datos debe generarse a partir de la estructura real de la instancia V1, no inventarse.
