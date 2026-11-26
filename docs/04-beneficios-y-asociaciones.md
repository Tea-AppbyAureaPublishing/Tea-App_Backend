# Auditoría de beneficios y asociaciones — Tea-App

**Versión:** revisión de documentación · **Catálogos de referencia:** 32 tés V1 y catálogo de infusiones de investigación v2

## Criterio de modelado

- `Benefit` es el catálogo único compartido.
- `TeaBenefit` y `InfusionBenefit` implementan relaciones muchos a muchos independientes.
- Cada bebida puede tener varios beneficios y cada beneficio puede relacionarse con muchos tés e infusiones.
- La interfaz muestra las mismas etiquetas para ambos tipos de ficha. No se exponen categorías de evidencia ni procedencia en la UI.
- Se conservan íntegramente las 11 etiquetas y las asociaciones de los 32 tés de V1 (171 relaciones).
- Los beneficios nuevos se añaden al catálogo común y se conectan solo cuando hay una razón aplicable a la especie, parte vegetal y preparación de la ficha.
- Las referencias describen componentes, composición de infusiones, uso tradicional o estudios sobre preparaciones concretas. No se debe extrapolar automáticamente desde extractos concentrados a cualquier taza.

## Catálogo compartido de beneficios

| Código | Etiqueta visible | Procedencia |
|---|---|---|
| `animo` | Estado de ánimo | V1 conservado |
| `mental` | Fatiga mental | V1 conservado |
| `gripe` | Congestión y resfriado | V1 conservado |
| `circulacion` | Circulación | V1 conservado |
| `detox` | Detox | V1 conservado |
| `antioxidante` | Antioxidante | V1 conservado |
| `peso` | Control de peso | V1 conservado |
| `digestivo` | Sistema digestivo | V1 conservado |
| `energía` | Energía | V1 conservado |
| `articular` | Inflamación articular | V1 conservado |
| `inmune` | Sistema inmune | V1 conservado |
| `relajante` | Relajación | Ampliación |
| `diuretico` | Diurético | Ampliación |
| `tos` | Tos | Ampliación |
| `sueno` | Descanso y sueño | Ampliación |
| `menstrual` | Bienestar menstrual | Ampliación |
| `apetito` | Apetito | Ampliación |
| `sudoracion` | Sudoración | Ampliación |

## Tés: asociaciones originales V1 conservadas

Los 32 registros y sus relaciones se han recuperado directamente de `public_html/js/teas-data.js`. El seed v6 sincroniza estas relaciones de forma explícita; no asigna únicamente antioxidante ni borra las asociaciones originales.

| Té | Beneficios V1 |
|---|---|
| Té Sencha | Estado de ánimo, Fatiga mental, Congestión y resfriado, Circulación, Antioxidante, Sistema digestivo, Inflamación articular, Energía, Sistema inmune |
| Té Long Jing | Estado de ánimo, Fatiga mental, Circulación, Antioxidante, Control de peso, Inflamación articular, Sistema inmune |
| Té Gyokuro | Estado de ánimo, Fatiga mental, Circulación, Detox, Antioxidante, Inflamación articular, Sistema inmune |
| Té Gunpowder | Estado de ánimo, Fatiga mental, Antioxidante, Control de peso, Sistema inmune |
| Té Bi lo Chung | Estado de ánimo, Fatiga mental, Circulación, Detox, Antioxidante, Sistema digestivo, Sistema inmune |
| Té Genmaicha | Estado de ánimo, Antioxidante, Sistema digestivo, Energía, Inflamación articular, Sistema inmune |
| Té Matcha | Estado de ánimo, Fatiga mental, Circulación, Detox, Antioxidante, Control de peso, Inflamación articular, Sistema inmune |
| Té Bai Hao Yin Zhen | Sistema inmune, Sistema digestivo, Detox, Antioxidante |
| Té Bai Mu Dan | Sistema inmune, Sistema digestivo, Detox, Circulación, Antioxidante |
| Té Shou Mei | Antioxidante |
| Té Gong Mei | Antioxidante, Circulación, Sistema digestivo, Sistema inmune |
| Té Jun Shan Yin Zhen | Estado de ánimo, Circulación, Antioxidante, Sistema digestivo, Inflamación articular, Sistema inmune |
| Té Huo Shan Huang Ya | Circulación, Antioxidante, Control de peso, Sistema digestivo, Sistema inmune |
| Té Tie Guan Yin | Estado de ánimo, Fatiga mental, Congestión y resfriado, Antioxidante, Energía, Inflamación articular, Sistema inmune, Sistema digestivo |
| Té Bai Hao Oolong | Congestión y resfriado, Antioxidante, Sistema digestivo, Energía, Sistema inmune |
| Té Baozhong Oolong | Sistema digestivo, Fatiga mental, Congestión y resfriado, Antioxidante |
| Té Shan Lin Xi | Antioxidante, Fatiga mental, Congestión y resfriado, Energía, Inflamación articular, Sistema inmune |
| Té Da Hong Pao Oolong | Estado de ánimo, Antioxidante, Control de peso, Sistema digestivo, Energía, Inflamación articular |
| Té Feng Huang Dan Cong | Antioxidante, Sistema digestivo, Energía, Inflamación articular |
| Té Jin Xuan Oolong | Antioxidante, Energía, Inflamación articular, Sistema inmune |
| Té Earl Grey | Antioxidante, Congestión y resfriado, Control de peso, Sistema digestivo, Sistema inmune |
| Té Assam | Antioxidante, Fatiga mental, Circulación, Control de peso, Energía |
| Té Darjeeling | Antioxidante, Inflamación articular, Sistema inmune |
| Té Ceilán | Estado de ánimo, Antioxidante, Control de peso, Inflamación articular, Sistema inmune |
| Té Keemun | Antioxidante, Fatiga mental, Circulación, Energía, Inflamación articular, Sistema inmune |
| Té Lapsang Souchong | Antioxidante, Sistema digestivo, Energía |
| Té English Breakfast | Antioxidante, Fatiga mental, Circulación, Control de peso, Energía, Inflamación articular, Sistema inmune |
| Té Masala Chai | Estado de ánimo, Fatiga mental, Antioxidante, Sistema digestivo, Energía, Inflamación articular |
| Té Fu Zhuan Cha | Antioxidante, Detox, Control de peso, Sistema digestivo |
| Té Liu Bao | Circulación, Congestión y resfriado, Antioxidante, Control de peso, Sistema digestivo, Energía, Sistema inmune |
| Té Sheng Pu-Erh | Detox, Circulación, Antioxidante, Sistema digestivo |
| Té Shu Pu-Erh | Detox, Circulación, Antioxidante, Sistema digestivo, Sistema inmune |

## Infusiones: asociaciones revisadas

| Infusión | Beneficios asociados | Justificación resumida |
|---|---|---|
| Manzanilla | Sistema digestivo, Antioxidante | Uso tradicional digestivo de la flor; contiene apigenina y otros flavonoides/compuestos fenólicos. |
| Menta Piperita | Sistema digestivo, Antioxidante | Uso tradicional digestivo de la hoja; la infusión contiene mentol y compuestos polifenólicos. |
| Hinojo | Sistema digestivo, Tos, Congestión y resfriado, Bienestar menstrual, Antioxidante | Los frutos se usan tradicionalmente paramolestias digestivas, tos asociada al resfriado y espasmos menstruales; contienen fenoles antioxidantes. |
| Anís Estrellado | Sistema digestivo, Antioxidante | Uso tradicional de los frutos en preparaciones digestivas y compuestos fenólicos con actividad antioxidante descrita. Usar solo Illicium verum alimentario; no extrapolar desde Pimpinella anisum ni desde Illicium anisatum. |
| Hierba Luisa | Sistema digestivo, Relajación, Descanso y sueño, Estado de ánimo, Antioxidante | EMA incluye áreas de estrés/sueño y gastrointestinal; las infusiones acuosas presentan fenoles y actividad antioxidante en ensayos químicos. |
| Valeriana | Relajación, Descanso y sueño | La raíz se asocia tradicionalmente con relajación y ayuda al sueño; la decocción acuosa contiene compuestos vegetales característicos. |
| Tila | Relajación, Descanso y sueño, Congestión y resfriado | Uso tradicional relacionado con estrés leve/sueño y síntomas del resfriado; se emplean las flores. |
| Melisa | Relajación, Sistema digestivo, Descanso y sueño, Estado de ánimo, Antioxidante | Uso tradicional digestivo, relajación y sueño; se ha estudiado además la relación con el estado de ánimo. Las hojas contienen ácido rosmarínico y otros fenoles. |
| Pasiflora | Relajación, Descanso y sueño | Uso tradicional de las partes aéreas para estrés leve y sueño; las infusiones de pasifloracontienen fenoles/flavonoides, aunque el perfil depende de la especie. |
| Lavanda | Relajación, Descanso y sueño, Antioxidante | Uso tradicional de determinadas preparaciones de flor para estrés leve y sueño; la flor contiene polifenoles y compuestos aromáticos. |
| Cola de Caballo | Diurético, Antioxidante | Uso tradicional diurético de partes aéreas estériles; también se han identificado compuestos fenólicos en extractos acuosos. |
| Diente de León | Sistema digestivo, Diurético, Apetito, Antioxidante | La raíz se asocia tradicionalmente con apetito y funciones digestivas/urinarias; contiene compuestos fenólicos. |
| Avena Verde | Relajación, Descanso y sueño | La parte aérea de Avena sativa tiene uso tradicional para estrés leve y sueño; la avena contiene ácidos fenólicos y avenantramidas, aunque el contenido depende de la parte usada. |
| Rooibos | Antioxidante | Las hojas y tallos contienen aspalatina y otros flavonoides; se han medido compuestos y capacidad antioxidante en infusiones. |
| Hibisco (Agua de Jamaica) | Antioxidante, Circulación | Los cálices contienen antocianinas y ácidos fenólicos; estudios de infusiones/bebidas han observado resultados cardiovasculares preliminares, sin equivaler a una promesa terapéutica. |
| Jengibre | Sistema digestivo, Apetito, Inflamación articular, Congestión y resfriado, Antioxidante | La raíz se asocia tradicionalmente con digestión, apetito, molestias articulares menores y síntomas del resfriado; contiene gingeroles y shogaoles. |
| Jengibre con Limón | Sistema digestivo, Apetito, Congestión y resfriado, Antioxidante | Comparte los beneficios asociados al jengibrepor contener 2 g de rizoma; no se atribuyen beneficios inmunitarios al limón ni a la mezcla sin datos de composición. |
| Canela | Sistema digestivo, Antioxidante | La corteza contiene polifenoles y compuestos aromáticos; la EMA recoge usos tradicionales digestivos para determinadas preparaciones de corteza. |
| Cúrcuma | Sistema digestivo, Antioxidante | El rizoma contiene curcuminoides y otros compuestos fenólicos; la EMA recoge uso tradicional digestivo para preparaciones de cúrcuma, aunque la cantidad extraída en una taza depende de la preparación. |
| Tomillo | Tos, Congestión y resfriado, Sistema digestivo, Antioxidante | Uso tradicional de hojas y flores para tos asociada al resfriado; también contiene timol, carvacrol y compuestos fenólicos. |
| Romero | Sistema digestivo, Antioxidante | Uso tradicional oral de la hoja para molestias digestivas; contiene ácido rosmarínico, ácido carnósico y otros fenoles. |
| Eucalipto | Tos, Congestión y resfriado | La hoja tiene uso tradicional para tos asociada al resfriado; se mantiene diferenciada del aceite esencial, que no debe ingerirse. |
| Salvia | Sistema digestivo, Sudoración, Antioxidante | Uso tradicional de la hoja para molestias digestivas y sudoración excesiva; contiene ácido rosmarínico y flavonoides. |
| Regaliz | Sistema digestivo, Tos, Congestión y resfriado, Antioxidante | La raíz se utiliza tradicionalmente para molestias digestivas y tos; contiene flavonoides y glicirricina, con advertencias de seguridad importantes. |

## Beneficios nuevos y posible relación con los tés

- `sueno`: se incorpora para infusiones con tradición de uso relacionada con el descanso (hierba luisa, valeriana, tila, melisa, pasiflora, lavanda y avena verde). No se conecta automáticamente a tés de *Camellia sinensis*: contienen cafeína y L-teanina, pero eso no basta para etiquetarlos como favorecedores del sueño.
- `menstrual`: se conecta al hinojo por el uso tradicional de sus frutos en espasmos menstruales. No se conecta a los tés de V1 porque el catálogo no identifica una preparación o ingrediente que justifique esa asociación.
- `apetito`: se conecta a raíz de diente de león y jengibre por usos tradicionales específicos. No se conecta a los tés; no se infiere desde el beneficio general `peso`.
- `sudoracion`: se conecta a salvia por el uso tradicional de la hoja. No se conecta a los tés.
- `relajante`, `diuretico` y `tos` se mantienen en el catálogo común y se relacionan con las infusiones correspondientes. No se añaden a tés por analogía.
- No se han inventado asociaciones de `detox`, `peso`, `inmune` o `articular` para infusiones solo por similitud de nombres o por estudios con extractos concentrados. Las asociaciones originales de V1 para tés sí se conservan exactamente como pidió el proyecto.

## Fuentes consultadas

### Tés de *Camellia sinensis*

- NCCIH, Tea: https://www.nccih.nih.gov/health/tea — composición general de los tés y diferencia entre té verdadero e infusiones herbales.
- Review, Processing, chemical signature and food industry applications of *Camellia sinensis* teas: https://pmc.ncbi.nlm.nih.gov/articles/PMC8605308/ — cambios en catequinas, polifenoles, cafeína y L-teanina según procesado.
- Study, Theanine and Caffeine Content of Infusions Prepared from Commercial Tea Samples: https://pubmed.ncbi.nlm.nih.gov/27019564/ — cuantificación en muestras comerciales de varios tipos de té.
- EFSA, caffeine and increased attention (claim assessment): https://www.efsa.europa.eu/en/efsajournal/pub/2054 — condiciones específicas para asociar cafeína con atención; no se generaliza a todos los tés sin cantidad medida.

### Infusiones y plantas

- EMA, manzanilla: https://www.ema.europa.eu/en/medicines/herbal/matricariae-flos
- EMA, menta piperita: https://www.ema.europa.eu/en/medicines/herbal/menthae-piperitae-folium
- EMA, hinojo: https://www.ema.europa.eu/en/medicines/herbal/foeniculi-dulcis-fructus
- EMA, hierba luisa: https://www.ema.europa.eu/en/medicines/herbal/verbenae-citriodorae-folium
- EMA, melisa: https://www.ema.europa.eu/en/medicines/herbal/melissae-folium
- EMA, valeriana: https://www.ema.europa.eu/en/medicines/herbal/valerianae-radix
- EMA, pasiflora: https://www.ema.europa.eu/en/medicines/herbal/passiflorae-herba
- EMA, tila: https://www.ema.europa.eu/en/medicines/herbal/tiliae-flos
- EMA, avena: https://www.ema.europa.eu/en/medicines/herbal/avenae-herba
- EMA, cola de caballo: https://www.ema.europa.eu/en/medicines/herbal/equiseti-herba
- EMA, diente de león: https://www.ema.europa.eu/en/medicines/herbal/taraxaci-officinalis-radix
- EMA, jengibre: https://www.ema.europa.eu/en/medicines/herbal/zingiberis-rhizoma
- EMA, tomillo: https://www.ema.europa.eu/en/medicines/herbal/thymi-herba
- EMA, eucalipto hoja: https://www.ema.europa.eu/en/medicines/herbal/eucalypti-folium
- EMA, romero: https://www.ema.europa.eu/en/medicines/herbal/rosmarini-folium
- EMA, salvia (monografía final): https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-salvia-officinalis-l-folium-revision-1_en.pdf — molestias digestivas y sudoración excesiva.
- EMA, canela de Ceilán: https://www.ema.europa.eu/en/documents/herbal-report/assessment-report-cinnamomum-verum-j-s-presl-cortex-and-corticis-aetheroleum_en.pdf — uso tradicional digestivo.
- EMA, cúrcuma: https://www.ema.europa.eu/en/medicines/herbal/curcumae-longae-rhizoma — uso tradicional digestivo.
- Star anise (*Illicium verum*) review: https://pmc.ncbi.nlm.nih.gov/articles/PMC10648513/ — composición, usos tradicionales y antioxidantes; no confundir con anís verde.
- EMA, salvia: https://www.ema.europa.eu/en/medicines/herbal/salviae-officinalis-folium
- PubMed, infusión de rooibos y flavonoides: https://pubmed.ncbi.nlm.nih.gov/14640601/
- PubMed, composición fenólica de cálices de hibisco: https://pubmed.ncbi.nlm.nih.gov/30426586/
- Review, resultados humanos de hibisco: https://pmc.ncbi.nlm.nih.gov/articles/PMC9033014/
- Meta-análisis de ensayos aleatorizados de hibisco y presión arterial: https://pubmed.ncbi.nlm.nih.gov/25875025/
- PubMed, composición y antioxidantes de infusión de hierba luisa: https://pubmed.ncbi.nlm.nih.gov/36421433/
- PubMed, composición polifenólica de infusión de menta: https://pubmed.ncbi.nlm.nih.gov/1290384/
- PubMed, compuestos fenólicos del hinojo: https://pubmed.ncbi.nlm.nih.gov/17498761/
- PubMed, infusiones de pasiflora y compuestos fenólicos: https://pubmed.ncbi.nlm.nih.gov/25087571/
- PubMed, compuestos fenólicos y actividad antioxidante de lavanda: https://pubmed.ncbi.nlm.nih.gov/35453396/
- PMC, compuestos fenólicos de cola de caballo: https://pmc.ncbi.nlm.nih.gov/articles/6245282/
- EMA, regaliz (monografía y precauciones): https://www.ema.europa.eu/en/medicines/herbal/liquiritiae-radix

## Nota de implementación

El seed v6 crea/actualiza el catálogo compartido de beneficios, sincroniza las 171 relaciones V1 de los 32 tés y sincroniza las relaciones de las 24 infusiones. `TeaBenefit` e `InfusionBenefit` siguen siendo tablas de unión muchos a muchos. La interfaz no debe distinguirel origen del beneficio. El seed no se ha ejecutado contra PostgreSQL.

## Estado de implementación y mantenimiento (26/11/2026)

Este documento conserva la auditoría de asociaciones y sus justificaciones. Para conocer los códigos y relaciones que realmente se cargan, consultar `prisma/seed.ts` y `prisma/schema.prisma`.

El catálogo de beneficios es compartido conceptualmente por tés e infusiones, mientras que las relaciones de cada tipo de producto se representan mediante sus modelos de asociación correspondientes. No debe modificarse una asignación únicamente por similitud de nombres: debe conservarse la justificación y la fuente indicada en esta auditoría.

### Revisión antes de ejecutar el seed

1. Confirmar que los códigos de beneficios del documento coinciden con los códigos definidos en el seed.
2. Confirmar que los nombres de los tés esperados coinciden con los registros existentes en la base de datos.
3. Confirmar que el catálogo de infusiones corresponde a la versión de investigación que se pretende cargar.
4. Ejecutar el seed solo en el entorno previsto y después verificar las relaciones resultantes.

### Precaución editorial

Los beneficios descritos son etiquetas informativas basadas en usos tradicionales o fuentes de investigación. No constituyen afirmaciones de eficacia clínica ni recomendaciones terapéuticas. Mantener las advertencias y matices de las justificaciones originales.
