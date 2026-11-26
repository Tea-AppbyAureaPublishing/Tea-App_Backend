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

  { code: "citrico", label: "Cítrico" },
  { code: "especiado", label: "Especiado" },
  { code: "acido", label: "Ácido" },
  { code: "cacao", label: "Cacao" },
  { code: "cremoso", label: "Cremoso" },
  { code: "balsamico", label: "Balsámico" },
  { code: "anisado", label: "Anisado" },
  { code: "tostado", label: "Tostado" },
  { code: "maltoso", label: "Maltoso" },];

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

const infusions: Array<any> = [
  {
    "sourceId": "BLEND-0001",
    "name": "Cáscara de limón granulado",
    "description": "Mezcla de infusión: cáscara de limón seca.",
    "compositionNames": [
      "cáscara de limón seca"
    ],
    "plantParts": [
      "Cáscara"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "citrico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0002",
    "name": "Cáscara de naranja",
    "description": "Mezcla de infusión: cáscara de naranja seca.",
    "compositionNames": [
      "cáscara de naranja seca"
    ],
    "plantParts": [
      "Cáscara"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "dulce",
      "citrico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0004",
    "name": "Infusión de cúrcuma e hinojos",
    "description": "Mezcla de infusión: cúrcuma (rodajas); jengibre; cacao; anís; hinojo; hojas de mora; aroma natural.",
    "compositionNames": [
      "cúrcuma (rodajas)",
      "jengibre",
      "cacao",
      "anís",
      "hinojo",
      "hojas de mora",
      "aroma natural"
    ],
    "plantParts": [
      "Rizoma",
      "Frutos",
      "Hojas",
      "Rodajas de rizoma",
      "Parte no especificada"
    ],
    "benefitCodes": [
      "digestivo",
      "apetito",
      "articular",
      "gripe",
      "tos",
      "menstrual",
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "terroso",
      "madera",
      "robusto",
      "especiado",
      "cacao"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua, dejar tapado y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0005",
    "name": "Infusión de frutas del bosque",
    "description": "Mezcla de infusión: arándanos; moras; pasas; bayas de enebro; hibisco; aroma natural.",
    "compositionNames": [
      "arándanos",
      "moras",
      "pasas",
      "bayas de enebro",
      "hibisco",
      "aroma natural"
    ],
    "plantParts": [
      "Cálices",
      "Frutos (bayas)",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "dulce",
      "robusto",
      "acido"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0006",
    "name": "Infusión de frutas granada, fresa y limón",
    "description": "Mezcla de infusión: granada; fresa; manzana; hibisco; escaramujo; cáscara de limón; lemongrass; aroma natural.",
    "compositionNames": [
      "granada",
      "fresa",
      "manzana",
      "hibisco",
      "escaramujo",
      "cáscara de limón",
      "lemongrass",
      "aroma natural"
    ],
    "plantParts": [
      "Cáscara",
      "Cálices",
      "Frutos",
      "Hojas"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "hyf",
      "dulce",
      "citrico",
      "acido"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua, dejar tapado y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0007",
    "name": "Infusión de frutas manzana turca",
    "description": "Mezcla de infusión: manzana; piña; vitamina C (ácido ascórbico); aroma natural.",
    "compositionNames": [
      "manzana",
      "piña",
      "vitamina C (ácido ascórbico)",
      "aroma natural"
    ],
    "plantParts": [
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "dulce",
      "citrico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0008",
    "name": "Infusión de frutas marco polo / hawai cóctel",
    "description": "Mezcla de infusión: papaya; piña; pasas; hibisco; escaramujo; corteza de naranja; aroma natural.",
    "compositionNames": [
      "papaya",
      "piña",
      "pasas",
      "hibisco",
      "escaramujo",
      "corteza de naranja",
      "aroma natural"
    ],
    "plantParts": [
      "Cáscara",
      "Cálices",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "dulce",
      "citrico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0009",
    "name": "Infusión de frutas, fresas y nata",
    "description": "Mezcla de infusión: fresas; nata; vainilla; manzana; hibisco; escaramujo; pétalos de aciano; aroma natural.",
    "compositionNames": [
      "fresas",
      "nata",
      "vainilla",
      "manzana",
      "hibisco",
      "escaramujo",
      "pétalos de aciano",
      "aroma natural"
    ],
    "plantParts": [
      "Cálices",
      "Frutos",
      "Flores (pétalos)",
      "Parte no especificada"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "dulce",
      "cremoso"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "La ficha indica 200 ml de agua a 95 °C, reposo tapado 5–8 min y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "La ficha indica 200 ml de agua a 95 °C, reposo tapado 5–8 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0010",
    "name": "Infusión de frutas, pera y canela",
    "description": "Mezcla de infusión: pera; manzana; hibisco; escaramujo; piña; canela; pétalos de girasol; aroma natural.",
    "compositionNames": [
      "pera",
      "manzana",
      "hibisco",
      "escaramujo",
      "piña",
      "canela",
      "pétalos de girasol",
      "aroma natural"
    ],
    "plantParts": [
      "Cálices",
      "Frutos",
      "Corteza",
      "Flores (pétalos)"
    ],
    "benefitCodes": [
      "digestivo",
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "fresco",
      "dulce",
      "madera",
      "robusto",
      "especiado"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0011",
    "name": "Infusión de jengibre y limón",
    "description": "Mezcla de infusión: jengibre; corteza de limón; regaliz; lemongrass; menta; aroma natural.",
    "compositionNames": [
      "jengibre",
      "corteza de limón",
      "regaliz",
      "lemongrass",
      "menta",
      "aroma natural"
    ],
    "plantParts": [
      "Cáscara",
      "Rizoma",
      "Hojas",
      "Raíz"
    ],
    "benefitCodes": [
      "digestivo",
      "apetito",
      "articular",
      "gripe",
      "tos",
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "terroso",
      "madera",
      "robusto",
      "citrico",
      "especiado",
      "balsamico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua, dejar tapado y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0012",
    "name": "Infusión de mango y jengibre",
    "description": "Mezcla de infusión: jengibre; mango; manzana; ortiga; aroma natural.",
    "compositionNames": [
      "jengibre",
      "mango",
      "manzana",
      "ortiga",
      "aroma natural"
    ],
    "plantParts": [
      "Rizoma",
      "Hojas (parte no especificada en la ficha)",
      "Frutos"
    ],
    "benefitCodes": [
      "digestivo",
      "apetito",
      "articular",
      "gripe",
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "dulce",
      "terroso",
      "robusto",
      "especiado"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "La ficha indica reposo 5–8 min; completar siguiendo indicaciones de ficha comercial.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "La ficha indica reposo 5–8 min; completar siguiendo indicaciones de ficha comercial."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0014",
    "name": "Infusión de piña colada",
    "description": "Mezcla de infusión: piña; coco; manzana; hibisco; escaramujo; aroma natural.",
    "compositionNames": [
      "piña",
      "coco",
      "manzana",
      "hibisco",
      "escaramujo",
      "aroma natural"
    ],
    "plantParts": [
      "Cálices",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "cremoso"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua, dejar tapado y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0015",
    "name": "Infusión de sandía y menta",
    "description": "Mezcla de infusión: sandía; melón; manzana; hibisco; bayas de saúco; menta; escaramujo; aroma natural.",
    "compositionNames": [
      "sandía",
      "melón",
      "manzana",
      "hibisco",
      "bayas de saúco",
      "menta",
      "escaramujo",
      "aroma natural"
    ],
    "plantParts": [
      "Cálices",
      "Frutos",
      "Hojas",
      "Frutos (bayas)"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "dulce",
      "citrico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua, dejar tapado y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0016",
    "name": "Infusión de vainilla y crema",
    "description": "Mezcla de infusión: manzana; flor de hibisco; cáscara de escaramujo.",
    "compositionNames": [
      "manzana",
      "flor de hibisco",
      "cáscara de escaramujo"
    ],
    "plantParts": [
      "Cálices",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "hyf",
      "dulce",
      "cremoso"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 100 °C, reposar tapado 5–10 min y colar.",
      "temperature": "100 °C",
      "time": "5–10 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 100 °C, reposar tapado 5–10 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "BLEND-0017",
    "name": "Infusión gran dama con frambuesa",
    "description": "Mezcla de infusión: frambuesa; cardamomo; bayas de saúco; hibisco; manzana; grosellas negras; moras; fresa; hojas de fresa; aroma natural.",
    "compositionNames": [
      "frambuesa",
      "cardamomo",
      "bayas de saúco",
      "hibisco",
      "manzana",
      "grosellas negras",
      "moras",
      "fresa",
      "hojas de fresa",
      "aroma natural"
    ],
    "plantParts": [
      "Cálices",
      "Semillas",
      "Hojas",
      "Frutos (bayas)",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "madera",
      "robusto",
      "especiado",
      "acido"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir una cucharadita a una taza; verter 200 ml de agua a 95 °C; dejar reposar tapado 5–8 minutos; colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir una cucharadita a una taza; verter 200 ml de agua a 95 °C; dejar reposar tapado 5–8 minutos; colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0008",
    "name": "Rooibos choco-menta",
    "description": "Mezcla de infusión: rooibos; trozos de chocolate; menta; aroma natural.",
    "compositionNames": [
      "rooibos",
      "trozos de chocolate",
      "menta",
      "aroma natural"
    ],
    "plantParts": [
      "Hojas",
      "Hojas y tallos finos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "fresco",
      "dulce",
      "terroso",
      "cacao",
      "balsamico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0011",
    "name": "Rooibos Granada",
    "description": "Mezcla de infusión: rooibos; granada; frutos rojos; canela; azahar; hibisco; aroma natural.",
    "compositionNames": [
      "rooibos",
      "granada",
      "frutos rojos",
      "canela",
      "azahar",
      "hibisco",
      "aroma natural"
    ],
    "plantParts": [
      "Cálices",
      "Hojas y tallos finos",
      "Corteza",
      "Flores",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion",
      "digestivo"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "hyf",
      "dulce",
      "acido",
      "especiado"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0018",
    "name": "Rooibos naranja y eucalipto",
    "description": "Mezcla de infusión: rooibos; eucalipto; corteza de naranja; azahar; aroma natural.",
    "compositionNames": [
      "rooibos",
      "eucalipto",
      "corteza de naranja",
      "azahar",
      "aroma natural"
    ],
    "plantParts": [
      "Cáscara",
      "Hojas",
      "Hojas y tallos finos",
      "Flores"
    ],
    "benefitCodes": [
      "antioxidante",
      "tos",
      "gripe"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "hyf",
      "citrico",
      "balsamico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0021",
    "name": "Rooibos original",
    "description": "Mezcla de infusión: rooibos.",
    "compositionNames": [
      "rooibos"
    ],
    "plantParts": [
      "Hojas y tallos finos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "dulce",
      "maltoso"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0022",
    "name": "Rooibos original puro verde",
    "description": "Mezcla de infusión: rooibos verde.",
    "compositionNames": [
      "rooibos verde"
    ],
    "plantParts": [
      "Hojas y tallos finos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "fresco",
      "hyf",
      "dulce",
      "maltoso"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0001",
    "name": "Rooibos a la fresa",
    "description": "Mezcla de infusión: rooibos; fresas; aroma natural.",
    "compositionNames": [
      "rooibos",
      "fresas",
      "aroma natural"
    ],
    "plantParts": [
      "Hojas y tallos finos",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "dulce",
      "terroso",
      "acido"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0002",
    "name": "Rooibos a la naranja",
    "description": "Mezcla de infusión: rooibos; corteza de naranja; azahar; aroma natural.",
    "compositionNames": [
      "rooibos",
      "corteza de naranja",
      "azahar",
      "aroma natural"
    ],
    "plantParts": [
      "Cáscara",
      "Hojas y tallos finos",
      "Flores"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "hyf",
      "citrico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0003",
    "name": "Rooibos aloe vera",
    "description": "Mezcla de infusión: rooibos; aloe vera; mate verde; regaliz; hojas de fresa; aroma.",
    "compositionNames": [
      "rooibos",
      "aloe vera",
      "mate verde",
      "regaliz",
      "hojas de fresa",
      "aroma"
    ],
    "plantParts": [
      "Raíz",
      "Hojas y tallos finos",
      "Hojas",
      "Frutos",
      "Parte no especificada"
    ],
    "benefitCodes": [
      "antioxidante",
      "digestivo",
      "tos",
      "gripe"
    ],
    "tastingNoteCodes": [
      "hyf",
      "dulce",
      "terroso",
      "madera",
      "especiado"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0004",
    "name": "Rooibos brownie",
    "description": "Mezcla de infusión: rooibos; cacao; almendras; caramelo; canela; aroma natural.",
    "compositionNames": [
      "rooibos",
      "cacao",
      "almendras",
      "caramelo",
      "canela",
      "aroma natural"
    ],
    "plantParts": [
      "Hojas y tallos finos",
      "Corteza"
    ],
    "benefitCodes": [
      "antioxidante",
      "digestivo"
    ],
    "tastingNoteCodes": [
      "dulce",
      "robusto",
      "cacao",
      "cremoso"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0007",
    "name": "Rooibos caramelo",
    "description": "Mezcla de infusión: rooibos; caramelo; aroma natural.",
    "compositionNames": [
      "rooibos",
      "caramelo",
      "aroma natural"
    ],
    "plantParts": [
      "Hojas y tallos finos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "dulce",
      "terroso",
      "cremoso"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0009",
    "name": "Rooibos esplendor de Al-Andalus",
    "description": "Mezcla de infusión: té verde; rooibos; fresas; hierbabuena; malva; rosas; aroma natural.",
    "compositionNames": [
      "té verde",
      "rooibos",
      "fresas",
      "hierbabuena",
      "malva",
      "rosas",
      "aroma natural"
    ],
    "plantParts": [
      "Hojas",
      "Hojas y tallos finos",
      "Parte no especificada",
      "Flores (pétalos)",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "hyf",
      "citrico"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir una cucharadita a una taza; verter 200 ml de agua a 80 °C; dejar reposar tapado 2–3 minutos; colar.",
      "temperature": "80 °C",
      "time": "2–3 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir una cucharadita a una taza; verter 200 ml de agua a 80 °C; dejar reposar tapado 2–3 minutos; colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0010",
    "name": "Rooibos frambuesa",
    "description": "Mezcla de infusión: rooibos; frambuesas; hojas de frambuesa; aroma natural.",
    "compositionNames": [
      "rooibos",
      "frambuesas",
      "hojas de frambuesa",
      "aroma natural"
    ],
    "plantParts": [
      "Hojas y tallos finos",
      "Frutos"
    ],
    "benefitCodes": [
      "antioxidante"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "hyf",
      "dulce",
      "acido"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar.",
      "temperature": "95 °C",
      "time": "4–5 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0012",
    "name": "Rooibos Hot Chocolat",
    "description": "Mezcla de infusión: rooibos; trozos de chocolate; canela cassia; cardamomo; jengibre; pimienta; aroma.",
    "compositionNames": [
      "rooibos",
      "trozos de chocolate",
      "canela cassia",
      "cardamomo",
      "jengibre",
      "pimienta",
      "aroma"
    ],
    "plantParts": [
      "Rizoma",
      "Hojas y tallos finos",
      "Corteza",
      "Semillas"
    ],
    "benefitCodes": [
      "antioxidante",
      "digestivo",
      "apetito",
      "articular",
      "gripe"
    ],
    "tastingNoteCodes": [
      "dulce",
      "terroso",
      "madera",
      "robusto",
      "cacao",
      "especiado"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
  },
  {
    "sourceId": "ROO-0013",
    "name": "Rooibos Kalahari",
    "description": "Mezcla de infusión: rooibos; lemongrass; trozos de chocolate; corteza de naranja; hibisco; pétalos de aciano; aroma.",
    "compositionNames": [
      "rooibos",
      "lemongrass",
      "trozos de chocolate",
      "corteza de naranja",
      "hibisco",
      "pétalos de aciano",
      "aroma"
    ],
    "plantParts": [
      "Cáscara",
      "Cálices",
      "Hojas",
      "Hojas y tallos finos",
      "Flores (pétalos)"
    ],
    "benefitCodes": [
      "antioxidante",
      "circulacion"
    ],
    "tastingNoteCodes": [
      "afrutado",
      "fresco",
      "hyf",
      "dulce",
      "cacao",
      "citrico",
      "acido"
    ],
    "preparation": {
      "name": "Preparación principal",
      "method": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar.",
      "temperature": "95 °C",
      "time": "5–8 min",
      "quantity": "2,5–3,5 g",
      "waterVolumeMl": 200,
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
    "isPublished": true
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
  const compositionCatalog = [
  {
    "name": "almendras",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "aloe vera",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "anís",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "aroma",
    "type": "Otro componente / aroma",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "aroma natural",
    "type": "Otro componente / aroma",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "arándanos",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "azahar",
    "type": "Flor / parte floral",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "bayas de enebro",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "bayas de saúco",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "cacao",
    "type": "Otro componente / aroma",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "canela",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "canela cassia",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "caramelo",
    "type": "Otro componente / aroma",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "cardamomo",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "coco",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "corteza de limón",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "corteza de naranja",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "cáscara de escaramujo",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "cáscara de limón",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "cáscara de limón seca",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "cáscara de naranja seca",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "cúrcuma (rodajas)",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "escaramujo",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "eucalipto",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "flor de hibisco",
    "type": "Flor / parte floral",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "frambuesa",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "frambuesas",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "fresa",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "fresas",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "frutos rojos",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "granada",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "grosellas negras",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "hibisco",
    "type": "Flor / parte floral",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "hierbabuena",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "hinojo",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "hojas de frambuesa",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "hojas de fresa",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "hojas de mora",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "jengibre",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "lemongrass",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "malva",
    "type": "Flor / parte floral",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "mango",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "manzana",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "mate verde",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "melón",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "menta",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "moras",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "nata",
    "type": "Otro componente / aroma",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "ortiga",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "papaya",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "pasas",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "pera",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "pimienta",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "piña",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "pétalos de aciano",
    "type": "Flor / parte floral",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "pétalos de girasol",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "regaliz",
    "type": "Especia / raíz",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "rooibos",
    "type": "Base de rooibos",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "rooibos verde",
    "type": "Base de rooibos",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "rosas",
    "type": "Flor / parte floral",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "sandía",
    "type": "Fruta",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "trozos de chocolate",
    "type": "Otro componente / aroma",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "té verde",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "vainilla",
    "type": "Botánico / vegetal",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  },
  {
    "name": "vitamina C (ácido ascórbico)",
    "type": "Otro componente / aroma",
    "note": "Componente declarado en la composición; no equivale a una parte vegetal."
  }
] as const;
  for (const component of compositionCatalog) {
    await prisma.compositionComponent.upsert({
      where: { name: component.name },
      update: { type: component.type, note: component.note },
      create: { name: component.name, type: component.type, note: component.note }
    });
  }
  const compositionRows = await prisma.compositionComponent.findMany({
    where: { name: { in: compositionCatalog.map((item) => item.name) } }
  });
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
    ...item.benefitCodes.filter((code: string) => !benefitByCode.has(code)).map((code: string) => `${item.name}: beneficio ${code}`),
    ...item.tastingNoteCodes.filter((code: string) => !noteByCode.has(code)).map((code: string) => `${item.name}: nota ${code}`)
  ]);
  if (missingInfusionCodes.length) {
    throw new Error(`El catálogo contiene códigos sin definir: ${missingInfusionCodes.join("; ")}`);
  }

  await prisma.$transaction(async (tx) => {
    await tx.teaBenefit.deleteMany({ where: { teaId: { in: teaRows.map((tea) => tea.id) } } });
    await tx.teaBenefit.createMany({ data: teaBenefitData, skipDuplicates: true });

    // Despublica registros heredados que no forman parte de las 29 fichas vigentes.
    await tx.infusion.updateMany({
      where: { name: { notIn: infusions.map((item) => item.name) } },
      data: { isPublished: false }
    });

    for (const item of infusions) {
      const infusion = await tx.infusion.upsert({
        where: { name: item.name },
        update: {
          description: item.description,
          plantParts: [...item.plantParts],
          isPublished: item.isPublished
        },
        create: {
          name: item.name,
          description: item.description,
          plantParts: [...item.plantParts],
          isPublished: item.isPublished
        }
      });

      await tx.infusionBenefit.deleteMany({ where: { infusionId: infusion.id } });
      await tx.infusionTastingNote.deleteMany({ where: { infusionId: infusion.id } });
      await tx.infusionPreparation.deleteMany({ where: { infusionId: infusion.id } });
      await tx.infusionComposition.deleteMany({ where: { infusionId: infusion.id } });

      const selectedComponents = compositionRows.filter((row) => item.compositionNames.includes(row.name));
      if (selectedComponents.length !== item.compositionNames.length) {
        const missing = item.compositionNames.filter((name: string) => !compositionRows.some((row) => row.name === name));
        throw new Error(`Componentes sin catálogo para ${item.name}: ${missing.join(", ")}`);
      }
      if (selectedComponents.length) {
        await tx.infusionComposition.createMany({
          data: selectedComponents.map((component) => ({ infusionId: infusion.id, componentId: component.id }))
        });
      }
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
