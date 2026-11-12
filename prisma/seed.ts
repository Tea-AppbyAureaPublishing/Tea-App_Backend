import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const benefits = [
  { code: "animo", label: "Estado de ánimo" },
  { code: "mental", label: "Fatiga mental" },
  { code: "gripe", label: "Congestión y resfriado" },
  { code: "circulacion", label: "Circulación" },
  { code: "detox", label: "Detox" },
  { code: "antioxidante", label: "Antioxidante" },
  { code: "peso", label: "Control de peso" },
  { code: "digestivo", label: "Sistema digestivo" },
  { code: "energia", label: "Energía" },
  { code: "articular", label: "Inflamación articular" },
  { code: "inmune", label: "Sistema inmune" },
  { code: "relajante", label: "Relajación" },
  { code: "diuretico", label: "Diurético" },
  { code: "tos", label: "Tos" },
  { code: "sueno", label: "Descanso y sueño" },
  { code: "menstrual", label: "Bienestar menstrual" },
  { code: "apetito", label: "Apetito" },
  { code: "sudoracion", label: "Sudoración" },
];

const tastingNotes = [
  { code: "hyf", label: "Herbal y floral" },
  { code: "dulce", label: "Dulce" },
  { code: "afrutado", label: "Afrutado" },
  { code: "secos", label: "Frutos secos" },
  { code: "umami", label: "Umami y marino" },
  { code: "fresco", label: "Fresco" },
  { code: "lacteo", label: "Lácteo" },
  { code: "terroso", label: "Terroso" },
  { code: "robusto", label: "Robusto" },
  { code: "madera", label: "Madera" },
];

const v1TeaBenefitAssignments: Record<string, string[]> = {
  "Té Sencha": [
    "animo",
    "mental",
    "gripe",
    "circulacion",
    "antioxidante",
    "digestivo",
    "articular",
    "energia",
    "inmune"
  ],
  "Té Long Jing": [
    "animo",
    "mental",
    "circulacion",
    "antioxidante",
    "peso",
    "articular",
    "inmune"
  ],
  "Té Gyokuro": [
    "animo",
    "mental",
    "circulacion",
    "detox",
    "antioxidante",
    "articular",
    "inmune"
  ],
  "Té Gunpowder": [
    "animo",
    "mental",
    "antioxidante",
    "peso",
    "inmune"
  ],
  "Té Bi lo Chung": [
    "animo",
    "mental",
    "circulacion",
    "detox",
    "antioxidante",
    "digestivo",
    "inmune"
  ],
  "Té Genmaicha": [
    "animo",
    "antioxidante",
    "digestivo",
    "energia",
    "articular",
    "inmune"
  ],
  "Té Matcha": [
    "animo",
    "mental",
    "circulacion",
    "detox",
    "antioxidante",
    "peso",
    "articular",
    "inmune"
  ],
  "Té Bai Hao Yin Zhen": [
    "inmune",
    "digestivo",
    "detox",
    "antioxidante"
  ],
  "Té Bai Mu Dan": [
    "inmune",
    "digestivo",
    "detox",
    "circulacion",
    "antioxidante"
  ],
  "Té Shou Mei": [
    "antioxidante"
  ],
  "Té Gong Mei": [
    "antioxidante",
    "circulacion",
    "digestivo",
    "inmune"
  ],
  "Té Jun Shan Yin Zhen": [
    "animo",
    "circulacion",
    "antioxidante",
    "digestivo",
    "articular",
    "inmune"
  ],
  "Té Huo Shan Huang Ya": [
    "circulacion",
    "antioxidante",
    "peso",
    "digestivo",
    "inmune"
  ],
  "Té Tie Guan Yin": [
    "animo",
    "mental",
    "gripe",
    "antioxidante",
    "energia",
    "articular",
    "inmune"
  ],
  "Té Bai Hao Oolong": [
    "gripe",
    "antioxidante",
    "digestivo",
    "energia",
    "inmune"
  ],
  "Té Baozhong Oolong": [
    "digestivo",
    "mental",
    "gripe",
    "antioxidante"
  ],
  "Té Shan Lin Xi": [
    "antioxidante",
    "mental",
    "gripe",
    "energia",
    "articular",
    "inmune"
  ],
  "Té Da Hong Pao Oolong": [
    "animo",
    "antioxidante",
    "peso",
    "digestivo",
    "energia",
    "articular"
  ],
  "Té Feng Huang Dan Cong": [
    "antioxidante",
    "digestivo",
    "energia",
    "articular"
  ],
  "Té Jin Xuan Oolong": [
    "antioxidante",
    "energia",
    "articular",
    "inmune"
  ],
  "Té Earl Grey": [
    "antioxidante",
    "gripe",
    "peso",
    "digestivo",
    "inmune"
  ],
  "Té Assam": [
    "antioxidante",
    "mental",
    "circulacion",
    "peso",
    "energia"
  ],
  "Té Darjeeling": [
    "antioxidante",
    "articular",
    "inmune"
  ],
  "Té Ceilán": [
    "animo",
    "antioxidante",
    "peso",
    "articular",
    "inmune"
  ],
  "Té Keemun": [
    "antioxidante",
    "mental",
    "circulacion",
    "energia",
    "articular",
    "inmune"
  ],
  "Té Lapsang Souchong": [
    "antioxidante",
    "digestivo",
    "energia"
  ],
  "Té English Breakfast": [
    "antioxidante",
    "mental",
    "circulacion",
    "peso",
    "energia",
    "articular",
    "inmune"
  ],
  "Té Masala Chai": [
    "animo",
    "mental",
    "antioxidante",
    "digestivo",
    "energia",
    "articular"
  ],
  "Té Fu Zhuan Cha": [
    "antioxidante",
    "detox",
    "peso",
    "digestivo"
  ],
  "Té Liu Bao": [
    "circulacion",
    "gripe",
    "antioxidante",
    "peso",
    "digestivo",
    "energia",
    "inmune"
  ],
  "Té Sheng Pu-Erh": [
    "detox",
    "circulacion",
    "antioxidante",
    "digestivo"
  ],
  "Té Shu Pu-Erh": [
    "detox",
    "circulacion",
    "antioxidante",
    "digestivo",
    "inmune"
  ]
};

const infusions = [
  {
    "name": "Manzanilla",
    "botanicalName": "Matricaria recutita L.",
    "plantPart": "Capítulos florales",
    "category": "Digestivas y estomacales",
    "description": "Infusión floral, suave y ligeramente dulce, elaborada con capítulos florales de manzanilla.",
    "benefitCodes": ["digestivo", "antioxidante"],
    "tastingNoteCodes": [
      "hyf",
      "dulce"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-7 minutos",
      "quantity": "2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las flores y mantener tapado durante el reposo."
    }
  },
  {
    "name": "Menta Piperita",
    "botanicalName": "Mentha × piperita L.",
    "plantPart": "Hojas",
    "category": "Digestivas y estomacales",
    "description": "Infusión fresca y mentolada elaborada con hojas de menta piperita.",
    "benefitCodes": ["digestivo", "antioxidante"],
    "tastingNoteCodes": [
      "fresco",
      "hyf"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-7 minutos",
      "quantity": "2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las hojas y mantener tapado."
    }
  },
  {
    "name": "Hinojo",
    "botanicalName": "Foeniculum vulgare Mill.",
    "plantPart": "Frutos (comúnmente llamados semillas)",
    "category": "Digestivas y estomacales",
    "description": "Infusión de frutos de hinojo con aroma anisado y sabor dulce y herbal.",
    "benefitCodes": ["digestivo", "tos", "gripe", "menstrual", "antioxidante"],
    "tastingNoteCodes": [
      "dulce",
      "hyf"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Infusión de frutos ligeramente machacados",
      "method": "Infusión de frutos ligeramente machacados",
      "temperature": "100 °C",
      "time": "15 minutos",
      "quantity": "1,5 g",
      "waterVolumeMl": 250,
      "instructions": "Machacar ligeramente los frutos, añadir agua hirviendo y dejar reposar tapado."
    }
  },
  {
    "name": "Anís Estrellado",
    "botanicalName": "Illicium verum Hook.f.",
    "plantPart": "Frutos (folículos estrellados)",
    "category": "Digestivas y estomacales",
    "description": "Infusión aromática de anís estrellado, de perfil anisado, cálido y dulce. Usar exclusivamente producto alimentario correctamente identificado.",
    "benefitCodes": ["digestivo", "antioxidante"],
    "tastingNoteCodes": [
      "dulce",
      "robusto"
    ],
    "isPublished": true,
    "safetyNotes": "No usar anís estrellado japonés (Illicium anisatum), que es tóxico. No asignar propiedades medicinales por similitud con el anís verde (Pimpinella anisum).",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-8 minutos",
      "quantity": "1 estrella pequeña (aprox. 1-2 g)",
      "waterVolumeMl": 250,
      "instructions": "Usar únicamente anís estrellado chino (Illicium verum) de proveedor alimentario trazable; infusionar y colar."
    }
  },
  {
    "name": "Hierba Luisa",
    "botanicalName": "Aloysia citrodora Paláu",
    "plantPart": "Hojas",
    "category": "Digestivas y estomacales",
    "description": "Infusión de hojas con aroma cítrico intenso y sabor fresco, ligeramente dulce.",
    "benefitCodes": ["digestivo", "relajante", "sueno", "animo", "antioxidante"],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "hyf"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "90-95 °C",
      "time": "5-7 minutos",
      "quantity": "1,5-2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las hojas y mantener tapado."
    }
  },
  {
    "name": "Valeriana",
    "botanicalName": "Valeriana officinalis L.",
    "plantPart": "Raíz y rizoma",
    "category": "Relajantes y calmantes",
    "description": "Infusión de raíz de valeriana, de aroma intenso y terroso. Su uso tradicional se relaciona con síntomas leves de estrés y ayuda al sueño; no se describe como sedante garantizado.",
    "benefitCodes": ["relajante", "sueno"],
    "tastingNoteCodes": [
      "terroso",
      "madera"
    ],
    "isPublished": true,
    "safetyNotes": "Puede causar somnolencia. Evitar combinar con alcohol o sedantes sin consejo profesional. La monografía EMA describe preparaciones y posologías medicinales específicas que no deben inferirse de esta receta alimentaria.",
    "preparation": {
      "name": "Infusión de raíz",
      "method": "Infusión de raíz",
      "temperature": "100 °C",
      "time": "10-15 minutos",
      "quantity": "1,5-2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter agua hirviendo sobre la raíz troceada y dejar reposar tapado; colar."
    }
  },
  {
    "name": "Tila",
    "botanicalName": "Tilia cordata Mill. / Tilia platyphyllos Scop.",
    "plantPart": "Flores e inflorescencias",
    "category": "Relajantes y calmantes",
    "description": "Infusión floral delicada, suave y ligeramente dulce, elaborada con flores de tilo.",
    "benefitCodes": ["relajante", "sueno", "gripe"],
    "tastingNoteCodes": [
      "hyf",
      "dulce"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-10 minutos",
      "quantity": "2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las flores y mantener tapado."
    }
  },
  {
    "name": "Melisa",
    "botanicalName": "Melissa officinalis L.",
    "plantPart": "Hojas",
    "category": "Relajantes y calmantes",
    "description": "Infusión herbal fresca con notas cítricas, elaborada con hojas de melisa o toronjil.",
    "benefitCodes": ["relajante", "digestivo", "sueno", "animo", "antioxidante"],
    "tastingNoteCodes": [
      "hyf",
      "fresco",
      "afrutado"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "90-95 °C",
      "time": "5-7 minutos",
      "quantity": "2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las hojas y mantener tapado."
    }
  },
  {
    "name": "Pasiflora",
    "botanicalName": "Passiflora incarnata L.",
    "plantPart": "Partes aéreas",
    "category": "Relajantes y calmantes",
    "description": "Infusión herbal de pasiflora. Su uso tradicional se relaciona con el alivio de síntomas leves de estrés mental y la ayuda al sueño.",
    "benefitCodes": ["relajante", "sueno"],
    "tastingNoteCodes": [
      "hyf",
      "terroso"
    ],
    "isPublished": true,
    "safetyNotes": "No combinar con alcohol ni sedantes sin consejo profesional. No utilizar la ficha como recomendación para tratar insomnio.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-10 minutos",
      "quantity": "1,5-2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las partes aéreas secas y mantener tapado."
    }
  },
  {
    "name": "Lavanda",
    "botanicalName": "Lavandula angustifolia Mill.",
    "plantPart": "Flores",
    "category": "Relajantes y calmantes",
    "description": "Infusión floral muy aromática, con notas herbales y ligeramente dulces.",
    "benefitCodes": ["relajante", "sueno", "antioxidante"],
    "tastingNoteCodes": [
      "hyf",
      "dulce"
    ],
    "isPublished": true,
    "safetyNotes": "La asociación relajante refleja uso tradicional de determinadas preparaciones de flor; no afirmar que cura cefaleas tensionales.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "90-95 °C",
      "time": "5-7 minutos",
      "quantity": "1-2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las flores y mantener tapado para conservar el aroma."
    }
  },
  {
    "name": "Cola de Caballo",
    "botanicalName": "Equisetum arvense L.",
    "plantPart": "Partes aéreas estériles",
    "category": "Diuréticas y depurativas",
    "description": "Infusión herbal de cola de caballo. La EMA reconoce el uso tradicional de determinadas preparaciones para aumentar la producción de orina y favorecer el lavado de las vías urinarias en molestias menores.",
    "benefitCodes": ["diuretico", "antioxidante"],
    "tastingNoteCodes": [
      "hyf",
      "terroso"
    ],
    "isPublished": true,
    "safetyNotes": "No utilizar si existe recomendación médica de limitar líquidos, por ejemplo en enfermedad renal o cardiaca grave. No describir como detox ni como eliminadora de toxinas.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "100 °C",
      "time": "10-15 minutos",
      "quantity": "2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter agua hirviendo sobre las partes aéreas secas, mantener tapado y colar."
    }
  },
  {
    "name": "Diente de León",
    "botanicalName": "Taraxacum officinale F.H. Wigg.",
    "plantPart": "Raíz",
    "category": "Diuréticas y depurativas",
    "description": "Infusión de raíz de diente de león, de sabor herbal, terroso y ligeramente amargo.",
    "benefitCodes": ["digestivo", "diuretico", "apetito", "antioxidante"],
    "tastingNoteCodes": [
      "terroso",
      "robusto"
    ],
    "isPublished": true,
    "safetyNotes": "No afirmar que depura el hígado. Precaución en obstrucción biliar, colangitis, cálculos o enfermedades biliares; evitar si se recomienda restringir líquidos.",
    "preparation": {
      "name": "Decocción suave",
      "method": "Decocción suave",
      "temperature": "100 °C",
      "time": "10-15 minutos",
      "quantity": "2 g",
      "waterVolumeMl": 250,
      "instructions": "Añadir la raíz troceada al agua, mantener hervor suave y colar."
    }
  },
  {
    "name": "Avena Verde",
    "botanicalName": "Avena sativa L.",
    "plantPart": "Partes aéreas verdes (sumidades antes de madurar el grano)",
    "category": "Diuréticas y depurativas",
    "description": "Infusión suave de partes aéreas verdes de avena, de perfil vegetal y delicado.",
    "benefitCodes": ["relajante", "sueno"],
    "tastingNoteCodes": [
      "hyf",
      "dulce",
      "terroso"
    ],
    "isPublished": true,
    "safetyNotes": "No atribuir efectos detox o depurativos. Confirmar especie, parte vegetal y ausencia de contaminación cruzada con gluten según el proveedor.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-10 minutos",
      "quantity": "2-3 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre la planta seca y mantener tapado."
    }
  },
  {
    "name": "Rooibos",
    "botanicalName": "Aspalathus linearis (Burm.f.) R.Dahlgren",
    "plantPart": "Hojas y tallos finos",
    "category": "Frutales y aromáticas",
    "description": "Infusión sudafricana rojiza, naturalmente sin cafeína, con sabor redondo, dulce, terroso y amaderado.",
    "benefitCodes": ["antioxidante"],
    "tastingNoteCodes": [
      "dulce",
      "terroso",
      "madera"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-7 minutos",
      "quantity": "2,5 g",
      "waterVolumeMl": 250,
      "instructions": "Infusionar las hojas y tallos finos y colar."
    }
  },
  {
    "name": "Hibisco (Agua de Jamaica)",
    "botanicalName": "Hibiscus sabdariffa L.",
    "plantPart": "Cálices",
    "category": "Frutales y aromáticas",
    "description": "Infusión de cálices de hibisco de color rojo intenso y perfil ácido, fresco y afrutado.",
    "benefitCodes": ["antioxidante", "circulacion"],
    "tastingNoteCodes": [
      "afrutado",
      "fresco"
    ],
    "isPublished": true,
    "safetyNotes": "No afirmar que regula la presión arterial ni que aporta un efecto terapéutico. El contenido de vitamina C depende de la materia prima y del proceso.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-10 minutos",
      "quantity": "2,5 g",
      "waterVolumeMl": 250,
      "instructions": "Infusionar los cálices y colar; ajustar el tiempo a la intensidad deseada."
    }
  },
  {
    "name": "Jengibre",
    "botanicalName": "Zingiber officinale Roscoe",
    "plantPart": "Rizoma",
    "category": "Frutales y aromáticas",
    "description": "Preparación de rizoma de jengibre con sabor intenso, cálido, especiado y terroso.",
    "benefitCodes": ["digestivo", "apetito", "articular", "gripe", "antioxidante"],
    "tastingNoteCodes": [
      "robusto",
      "fresco",
      "terroso"
    ],
    "isPublished": true,
    "safetyNotes": null,
    "preparation": {
      "name": "Decocción",
      "method": "Decocción",
      "temperature": "100 °C",
      "time": "8-10 minutos",
      "quantity": "5 g de rizoma fresco",
      "waterVolumeMl": 250,
      "instructions": "Cortar el rizoma en rodajas, mantener un hervor suave y colar."
    }
  },
  {
    "name": "Jengibre con Limón",
    "botanicalName": "Zingiber officinale Roscoe + Citrus limon (L.) Osbeck",
    "plantPart": "Rizoma de jengibre y piel de limón",
    "category": "Frutales y aromáticas",
    "description": "Mezcla aromática de jengibre y piel de limón, con perfil cítrico, fresco y especiado.",
    "benefitCodes": ["digestivo", "apetito", "gripe", "antioxidante"],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "robusto"
    ],
    "isPublished": true,
    "safetyNotes": "No afirmar que activa las defensas ni que trata el dolor de garganta. Usar piel de limón apta para consumo y bien lavada.",
    "preparation": {
      "name": "Infusión con hervor suave",
      "method": "Infusión con hervor suave",
      "temperature": "95-100 °C",
      "time": "8-10 minutos",
      "quantity": "2 g de jengibre + 1 g de piel de limón",
      "waterVolumeMl": 250,
      "instructions": "Añadir el jengibre y la piel de limón al agua caliente; mantener tapado y colar."
    }
  },
  {
    "name": "Canela",
    "botanicalName": "Cinnamomum verum J.Presl",
    "plantPart": "Corteza",
    "category": "Frutales y aromáticas",
    "description": "Infusión cálida y especiada de corteza de canela, con notas dulces y amaderadas.",
    "benefitCodes": ["digestivo", "antioxidante"],
    "tastingNoteCodes": [
      "dulce",
      "madera",
      "robusto"
    ],
    "isPublished": true,
    "safetyNotes": "No afirmar que regula la glucemia. Priorizar canela de Ceilán (Cinnamomum verum) para reducir la exposición a cumarina frente a variedades con mayor contenido.",
    "preparation": {
      "name": "Decocción suave",
      "method": "Decocción suave",
      "temperature": "100 °C",
      "time": "10-15 minutos",
      "quantity": "1-2 g de corteza",
      "waterVolumeMl": 250,
      "instructions": "Añadir la corteza al agua y mantener hervor suave; colar."
    }
  },
  {
    "name": "Cúrcuma",
    "botanicalName": "Curcuma longa L.",
    "plantPart": "Rizoma",
    "category": "Otras plantas y raíces medicinales",
    "description": "Preparación de rizoma de cúrcuma, de color dorado y perfil terroso, cálido y ligeramente amargo.",
    "benefitCodes": ["digestivo", "antioxidante"],
    "tastingNoteCodes": [
      "terroso",
      "robusto"
    ],
    "isPublished": true,
    "safetyNotes": "No presentar como antiinflamatorio clínicamente demostrado. Las preparaciones concentradas pueden tener riesgos e interacciones diferentes a una infusión alimentaria.",
    "preparation": {
      "name": "Decocción suave",
      "method": "Decocción suave",
      "temperature": "100 °C",
      "time": "8-10 minutos",
      "quantity": "2 g de rizoma seco",
      "waterVolumeMl": 250,
      "instructions": "Añadir el rizoma troceado al agua, mantener hervor suave y colar."
    }
  },
  {
    "name": "Tomillo",
    "botanicalName": "Thymus vulgaris L. / Thymus zygis L.",
    "plantPart": "Hojas y flores",
    "category": "Otras plantas y raíces medicinales",
    "description": "Infusión aromática de tomillo, de sabor herbal intenso, cálido y ligeramente especiado.",
    "benefitCodes": ["tos", "gripe", "digestivo", "antioxidante"],
    "tastingNoteCodes": [
      "hyf",
      "robusto"
    ],
    "isPublished": true,
    "safetyNotes": "La EMA recoge uso tradicional de determinadas preparaciones para tos productiva asociada al resfriado; no describirlo como antiséptico respiratorio ni sustituto de atención médica.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-10 minutos",
      "quantity": "1-2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las hojas y flores y mantener tapado."
    }
  },
  {
    "name": "Romero",
    "botanicalName": "Salvia rosmarinus Spenn. (sin. Rosmarinus officinalis L.)",
    "plantPart": "Hojas",
    "category": "Otras plantas y raíces medicinales",
    "description": "Infusión herbal de aroma resinoso, intenso y ligeramente alcanforado.",
    "benefitCodes": ["digestivo", "antioxidante"],
    "tastingNoteCodes": [
      "robusto",
      "madera",
      "hyf"
    ],
    "isPublished": true,
    "safetyNotes": "No afirmar que mejora la memoria o la circulación sin evidencia específica para la preparación. Evitar convertir la ficha en consejo terapéutico.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-8 minutos",
      "quantity": "1-2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las hojas y mantener tapado."
    }
  },
  {
    "name": "Eucalipto",
    "botanicalName": "Eucalyptus globulus Labill.",
    "plantPart": "Hojas",
    "category": "Otras plantas y raíces medicinales",
    "description": "Infusión de hojas de eucalipto con aroma balsámico y perfil herbal intenso.",
    "benefitCodes": ["tos", "gripe"],
    "tastingNoteCodes": [
      "fresco",
      "robusto",
      "hyf"
    ],
    "isPublished": true,
    "safetyNotes": "Usar solo hojas de calidad alimentaria identificadas. Nunca ingerir aceite esencial de eucalipto. Revisar edad, embarazo, enfermedades y medicación antes de recomendar uso medicinal.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "95-100 °C",
      "time": "5-10 minutos",
      "quantity": "1,5-2 g",
      "waterVolumeMl": 250,
      "instructions": "Verter agua caliente sobre las hojas secas y colar."
    }
  },
  {
    "name": "Salvia",
    "botanicalName": "Salvia officinalis L.",
    "plantPart": "Hojas",
    "category": "Otras plantas y raíces medicinales",
    "description": "Infusión de hojas de salvia, de sabor herbal intenso, seco y ligeramente alcanforado.",
    "benefitCodes": ["digestivo", "sudoracion", "antioxidante"],
    "tastingNoteCodes": [
      "robusto",
      "hyf",
      "terroso"
    ],
    "isPublished": true,
    "safetyNotes": "No afirmar que regula hormonas ni que trata sofocos. La salvia puede contener tuyona; evitar el uso prolongado o concentrado y no recomendar durante embarazo o lactancia sin consejo profesional.",
    "preparation": {
      "name": "Infusión",
      "method": "Infusión",
      "temperature": "90-95 °C",
      "time": "5-7 minutos",
      "quantity": "1-1,5 g",
      "waterVolumeMl": 250,
      "instructions": "Verter el agua sobre las hojas y mantener tapado."
    }
  },
  {
    "name": "Regaliz",
    "botanicalName": "Glycyrrhiza glabra L.",
    "plantPart": "Raíz",
    "category": "Otras plantas y raíces medicinales",
    "description": "Infusión de raíz de regaliz con sabor naturalmente dulce, intenso y amaderado.",
    "benefitCodes": ["digestivo", "tos", "gripe", "antioxidante"],
    "tastingNoteCodes": [
      "dulce",
      "madera",
      "robusto"
    ],
    "isPublished": true,
    "safetyNotes": "Contiene glicirricina: puede elevar la presión arterial y alterar el potasio. No recomendar a personas con hipertensión, enfermedad cardiaca o renal, ni durante embarazo; puede interactuar con medicamentos.",
    "preparation": {
      "name": "Decocción suave",
      "method": "Decocción suave",
      "temperature": "95-100 °C",
      "time": "5-10 minutos",
      "quantity": "1-1,5 g",
      "waterVolumeMl": 250,
      "instructions": "Añadir la raíz troceada al agua caliente, mantener hervor suave y colar."
    }
  }
];

async function main() {
  for (const benefit of benefits) {
    await prisma.benefit.upsert({ where: { code: benefit.code }, update: { label: benefit.label }, create: benefit });
  }
  for (const note of tastingNotes) {
    await prisma.tastingNote.upsert({ where: { code: note.code }, update: { label: note.label }, create: note });
  }
  const benefitRows = await prisma.benefit.findMany({ where: { code: { in: benefits.map((item) => item.code) } } });
  const noteRows = await prisma.tastingNote.findMany({ where: { code: { in: tastingNotes.map((item) => item.code) } } });
  // Sincroniza las 170 relaciones originales de V1 para los 32 tés.
  // Se conservan los códigos y asociaciones que ya estaban verificados en el catálogo original.
  const teaNames = Object.keys(v1TeaBenefitAssignments);
  const teaRows = await prisma.tea.findMany({
    where: { name: { in: teaNames } },
    select: { id: true, name: true }
  });
  const foundTeaNames = new Set(teaRows.map((tea) => tea.name));
  const missingTeaNames = teaNames.filter((name) => !foundTeaNames.has(name));
  if (missingTeaNames.length) {
    throw new Error(`Faltan tés del catálogo V1 en la base de datos: ${missingTeaNames.join(", ")}`);
  }
  const benefitByCode = new Map<string, (typeof benefitRows)[number]>();
  for (const benefit of benefitRows) benefitByCode.set(benefit.code, benefit);
  const noteByCode = new Map<string, (typeof noteRows)[number]>();
  for (const note of noteRows) noteByCode.set(note.code, note);

  const teaBenefitData = teaRows.flatMap((tea) =>
    v1TeaBenefitAssignments[tea.name].map((code) => {
      const benefit = benefitByCode.get(code);
      if (!benefit) throw new Error(`No existe el beneficio ${code} requerido por ${tea.name}`);
      return { teaId: tea.id, benefitId: benefit.id };
    })
  );

  const missingInfusionCodes = infusions.flatMap((item) => [
    ...item.benefitCodes.filter((code) => !benefitByCode.has(code)).map((code) => `${item.name}: beneficio ${code}`),
    ...item.tastingNoteCodes.filter((code) => !noteByCode.has(code)).map((code) => `${item.name}: nota ${code}`)
  ]);
  if (missingInfusionCodes.length) {
    throw new Error(`El catálogo contiene códigos sin definir: ${missingInfusionCodes.join("; ")}`);
  }

  await prisma.$transaction(async (tx) => {
    await tx.teaBenefit.deleteMany({ where: { teaId: { in: teaRows.map((tea) => tea.id) } } });
    await tx.teaBenefit.createMany({ data: teaBenefitData, skipDuplicates: true });

    // Si existe un registro antiguo de Poleo Menta, se conserva pero queda fuera del catálogo público.
    await tx.infusion.updateMany({
      where: { name: "Poleo Menta" },
      data: { isPublished: false }
    });

    for (const item of infusions) {
      const infusion = await tx.infusion.upsert({
        where: { name: item.name },
        update: {
          description: item.description,
          botanicalName: item.botanicalName,
          plantPart: item.plantPart,
          category: item.category,
          safetyNotes: item.safetyNotes,
          isPublished: item.isPublished
        },
        create: {
          name: item.name,
          description: item.description,
          botanicalName: item.botanicalName,
          plantPart: item.plantPart,
          category: item.category,
          safetyNotes: item.safetyNotes,
          isPublished: item.isPublished
        }
      });

      await tx.infusionBenefit.deleteMany({ where: { infusionId: infusion.id } });
      await tx.infusionTastingNote.deleteMany({ where: { infusionId: infusion.id } });
      await tx.infusionPreparation.deleteMany({ where: { infusionId: infusion.id } });

      const selectedBenefits = benefitRows.filter((row) => item.benefitCodes.includes(row.code));
      const selectedNotes = noteRows.filter((row) => item.tastingNoteCodes.includes(row.code));

      if (selectedBenefits.length) {
        await tx.infusionBenefit.createMany({
          data: selectedBenefits.map((benefit) => ({ infusionId: infusion.id, benefitId: benefit.id }))
        });
      }
      if (selectedNotes.length) {
        await tx.infusionTastingNote.createMany({
          data: selectedNotes.map((note) => ({ infusionId: infusion.id, tastingNoteId: note.id }))
        });
      }
      if (item.preparation) {
        await tx.infusionPreparation.create({
          data: { ...item.preparation, infusionId: infusion.id, isPrimary: true }
        });
      }
    }
  });
  console.log(`Seed completado: ${teaRows.length} tés con ${teaBenefitData.length} relaciones V1 y ${infusions.length} infusiones (${infusions.filter((item) => item.isPublished).length} publicables).`);
}
main().catch((error) => { console.error("Error al cargar el catálogo de infusiones:", error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });
