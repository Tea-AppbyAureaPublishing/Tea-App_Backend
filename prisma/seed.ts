import { readFile } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SqlValue = string | number | null;
type SqlRow = Record<string, SqlValue>;
type TeaRelation = { teaName: string; codes: string[] };
type InfusionSeed = {
  name: string;
  description: string;
  compositionNames: string[];
  plantParts: string[];
  benefitCodes: string[];
  tastingNoteCodes: string[];
  preparation: { name: string; method: string; temperature: string; time: string; quantity: string; instructions?: string };
};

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

const infusions: InfusionSeed[] = [
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar."
    },
  },
  {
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
      "instructions": "La ficha indica 200 ml de agua a 95 °C, reposo tapado 5–8 min y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 5–8 min y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
  },
  {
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
      "instructions": "La ficha indica reposo 5–8 min; completar siguiendo indicaciones de ficha comercial."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua, dejar tapado y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 100 °C, reposar tapado 5–10 min y colar."
    },
  },
  {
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
      "instructions": "Añadir una cucharadita a una taza; verter 200 ml de agua a 95 °C; dejar reposar tapado 5–8 minutos; colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
  },
  {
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
      "instructions": "Añadir una cucharadita a una taza; verter 200 ml de agua a 80 °C; dejar reposar tapado 2–3 minutos; colar."
    },
  },
  {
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
      "instructions": "Añadir a 200 ml de agua a 95 °C, reposar tapado 4–5 min y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  },
  {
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
      "instructions": "Infusión: verter agua caliente sobre la mezcla, tapar, dejar reposar y colar."
    },
  }
];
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

function parseSqlValue(raw: string): SqlValue {
  const value = raw.trim();
  if (value.toUpperCase() === "NULL") return null;
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replace(/''/g, "'").replace(/\\'/g, "'");
  throw new Error(`Valor SQL no reconocido: ${value}`);
}

function splitSqlValues(input: string): SqlValue[][] {
  const rows: SqlValue[][] = [];
  let row: SqlValue[] = [];
  let token = "";
  let inString = false;
  let depth = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    const next = input[i + 1];
    if (char === "'" && inString && next === "'") { token += "''"; i++; continue; }
    if (char === "'" && (i === 0 || input[i - 1] !== "\\")) { inString = !inString; token += char; continue; }
    if (!inString && char === "(") { if (depth === 0) { row = []; token = ""; } else token += char; depth++; continue; }
    if (!inString && char === ")") { depth--; if (depth === 0) { row.push(parseSqlValue(token)); rows.push(row); token = ""; } else token += char; continue; }
    if (!inString && depth === 1 && char === ",") { row.push(parseSqlValue(token)); token = ""; continue; }
    if (depth > 0) token += char;
  }
  if (inString || depth !== 0) throw new Error("El SQL contiene una cadena o tupla sin cerrar.");
  return rows;
}

function getInsertRows(sql: string, table: string): SqlRow[] {
  const regex = new RegExp(`INSERT\\s+INTO\\s+${table}\\s*\\(([^)]+)\\)\\s*VALUES\\s*([\\s\\S]*?);`, "gi");
  const result: SqlRow[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(sql)) !== null) {
    const columns = match[1].split(",").map((column) => column.trim().replace(/[`"']/g, ""));
    for (const values of splitSqlValues(match[2])) {
      if (values.length !== columns.length) throw new Error(`Número de columnas incorrecto en INSERT INTO ${table}.`);
      result.push(Object.fromEntries(columns.map((column, index) => [column, values[index]])));
    }
  }
  return result;
}

function getSelectRelations(sql: string, table: "tea_symptoms" | "tea_flavors"): TeaRelation[] {
  const sections = sql.match(new RegExp(`INSERT\\s+INTO\\s+${table}\\s*\\([\\s\\S]*?;`, "gi")) ?? [];
  const relations: TeaRelation[] = [];
  for (const section of sections) {
    const regex = /\(t\.name\s*=\s*'((?:''|[^'])*)'\s+AND\s+[sf]\.key_name\s+IN\s*\(([^)]+)\)\)/gi;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(section)) !== null) {
      const codes = [...match[2].matchAll(/'((?:''|[^'])*)'/g)].map((item) => item[1].replace(/''/g, "'"));
      relations.push({ teaName: match[1].replace(/''/g, "'"), codes });
    }
  }
  return relations;
}

async function main() {
  const sql = await readFile("prisma/source/te-ologia-v1.sql", "utf8");
  const typeRows = getInsertRows(sql, "tea_types");
  const sourceBenefits = getInsertRows(sql, "symptoms");
  const sourceNotes = getInsertRows(sql, "flavors");
  const teaRows = getInsertRows(sql, "teas");
  const preparationRows = getInsertRows(sql, "preparations");
  const toolRows = getInsertRows(sql, "tools");
  const benefitRelations = getSelectRelations(sql, "tea_symptoms");
  const noteRelations = getSelectRelations(sql, "tea_flavors");

  const counts = {
    types: typeRows.length, teas: teaRows.length, sourceBenefits: sourceBenefits.length,
    sourceNotes: sourceNotes.length, preparations: preparationRows.length, tools: toolRows.length,
    teaBenefits: benefitRelations.reduce((n, r) => n + r.codes.length, 0),
    teaNotes: noteRelations.reduce((n, r) => n + r.codes.length, 0),
  };
  const expected = { types: 7, teas: 32, sourceBenefits: 11, sourceNotes: 10, preparations: 36, tools: 4, teaBenefits: 170, teaNotes: 103 };
  for (const key of Object.keys(expected) as (keyof typeof expected)[]) {
    if (counts[key] !== expected[key]) throw new Error(`El SQL V1 no coincide: ${key}: esperado ${expected[key]}, encontrado ${counts[key]}. No se ha escrito ningún dato.`);
  }

  const allBenefits = new Map<string, string>();
  for (const item of sourceBenefits) allBenefits.set(String(item.key_name), String(item.label));
  for (const item of benefits) allBenefits.set(item.code, item.label);
  const allNotes = new Map<string, string>();
  for (const item of sourceNotes) allNotes.set(String(item.key_name), String(item.label));
  for (const item of tastingNotes) allNotes.set(item.code, item.label);

  const componentNames = new Set<string>(compositionCatalog.map((item) => item.name));
  const missingComponents = [...new Set(infusions.flatMap((item) => item.compositionNames).filter((name) => !componentNames.has(name)))];
  if (missingComponents.length) throw new Error(`Faltan componentes en el catálogo: ${missingComponents.join(", ")}`);
  const missingCodes = infusions.flatMap((item) => [
    ...item.benefitCodes.filter((code) => !allBenefits.has(code)).map((code) => `${item.name}: beneficio ${code}`),
    ...item.tastingNoteCodes.filter((code) => !allNotes.has(code)).map((code) => `${item.name}: nota ${code}`),
  ]);
  if (missingCodes.length) throw new Error(`Códigos de infusión no definidos: ${missingCodes.join("; ")}`);

  await prisma.$transaction(async (tx) => {
    // 1. Catálogos base: se mantienen los upserts para actualizar etiquetas sin duplicar registros.
    const typeIdByOldId = new Map<number, number>();
    for (let i = 0; i < typeRows.length; i++) {
      const row = typeRows[i];
      const type = await tx.teaType.upsert({
        where: { name: String(row.name) },
        update: {},
        create: { name: String(row.name) },
      });
      typeIdByOldId.set(i + 1, type.id);
    }

    const benefitIdByCode = new Map<string, number>();
    for (const [code, label] of allBenefits) {
      const row = await tx.benefit.upsert({
        where: { code },
        update: { label },
        create: { code, label },
      });
      benefitIdByCode.set(code, row.id);
    }

    const noteIdByCode = new Map<string, number>();
    for (const [code, label] of allNotes) {
      const row = await tx.tastingNote.upsert({
        where: { code },
        update: { label },
        create: { code, label },
      });
      noteIdByCode.set(code, row.id);
    }

    // 2. Tés del catálogo V1.
    const teaIdByOldId = new Map<number, number>();
    const teaIdByName = new Map<string, number>();
    for (let i = 0; i < teaRows.length; i++) {
      const row = teaRows[i];
      const teaTypeId = typeIdByOldId.get(Number(row.type_id));
      if (!teaTypeId) {
        throw new Error(`El té ${String(row.name)} referencia un tipo inexistente (${String(row.type_id)}).`);
      }

      const tea = await tx.tea.upsert({
        where: { name: String(row.name) },
        update: { description: String(row.description), teaTypeId },
        create: { name: String(row.name), description: String(row.description), teaTypeId },
      });
      teaIdByOldId.set(i + 1, tea.id);
      teaIdByName.set(String(row.name), tea.id);
    }

    const managedTeaIds = [...teaIdByName.values()];

    // 3. Preparaciones: se insertan en bloque para reducir viajes a Supabase.
    // La primera preparación de cada té se marca como principal, igual que en el seed original.
    await tx.preparation.deleteMany({ where: { teaId: { in: managedTeaIds } } });

    const primaryOldTeaIds = new Set<number>();
    const preparationData = preparationRows.map((row) => {
      const oldTeaId = Number(row.tea_id);
      const teaId = teaIdByOldId.get(oldTeaId);
      if (!teaId) {
        throw new Error(`Preparación asociada a un ID de té V1 inexistente: ${oldTeaId}.`);
      }
      const isPrimary = !primaryOldTeaIds.has(oldTeaId);
      primaryOldTeaIds.add(oldTeaId);

      return {
        teaId,
        name: "Preparación principal",
        method: row.method_name === null ? null : String(row.method_name),
        temperature: String(row.temperature),
        time: String(row.brew_time),
        quantity: String(row.amount),
        isPrimary,
      };
    });

    if (preparationData.length) {
      await tx.preparation.createMany({ data: preparationData });
    }

    // Recuperamos los IDs de las preparaciones principales recién creadas.
    const primaryPreparations = await tx.preparation.findMany({
      where: { teaId: { in: managedTeaIds }, isPrimary: true },
      select: { id: true, teaId: true },
    });
    const primaryPreparationByTeaId = new Map(
      primaryPreparations.map((preparation) => [preparation.teaId, preparation.id]),
    );

    // 4. Utensilios y sus relaciones.
    const toolIdByName = new Map<string, number>();
    const toolLinks: { preparationId: number; toolId: number }[] = [];

    for (const row of toolRows) {
      const oldTeaId = Number(row.tea_id);
      const teaId = teaIdByOldId.get(oldTeaId);
      if (!teaId) {
        throw new Error(`El utensilio del té V1 ${oldTeaId} referencia un té inexistente.`);
      }

      const preparationId = primaryPreparationByTeaId.get(teaId);
      if (!preparationId) {
        throw new Error(`El utensilio del té V1 ${oldTeaId} no tiene preparación principal.`);
      }

      const raw = String(row.description);
      const separator = raw.indexOf(":");
      const name = separator >= 0 ? raw.slice(0, separator).trim() : raw;
      const description = separator >= 0 ? raw.slice(separator + 1).trim() : raw;

      let toolId = toolIdByName.get(name);
      if (!toolId) {
        const tool = await tx.preparationTool.upsert({
          where: { name },
          update: { description },
          create: { name, description },
        });
        toolId = tool.id;
        toolIdByName.set(name, toolId);
      }

      toolLinks.push({ preparationId, toolId });
    }

    if (toolLinks.length) {
      await tx.preparationToolLink.createMany({
        data: toolLinks,
        skipDuplicates: true,
      });
    }

    // 5. Relaciones de beneficios y notas de cata de los tés.
    await tx.teaBenefit.deleteMany({ where: { teaId: { in: managedTeaIds } } });
    await tx.teaTastingNote.deleteMany({ where: { teaId: { in: managedTeaIds } } });

    const teaBenefitData: { teaId: number; benefitId: number }[] = [];
    for (const relation of benefitRelations) {
      const teaId = teaIdByName.get(relation.teaName);
      if (!teaId) {
        throw new Error(`No existe el té ${relation.teaName} en una relación de beneficio.`);
      }
      for (const code of relation.codes) {
        const benefitId = benefitIdByCode.get(code);
        if (!benefitId) throw new Error(`No existe el beneficio ${code}.`);
        teaBenefitData.push({ teaId, benefitId });
      }
    }

    const teaTastingNoteData: { teaId: number; tastingNoteId: number }[] = [];
    for (const relation of noteRelations) {
      const teaId = teaIdByName.get(relation.teaName);
      if (!teaId) {
        throw new Error(`No existe el té ${relation.teaName} en una relación de nota.`);
      }
      for (const code of relation.codes) {
        const tastingNoteId = noteIdByCode.get(code);
        if (!tastingNoteId) throw new Error(`No existe la nota ${code}.`);
        teaTastingNoteData.push({ teaId, tastingNoteId });
      }
    }

    if (teaBenefitData.length) {
      await tx.teaBenefit.createMany({ data: teaBenefitData, skipDuplicates: true });
    }
    if (teaTastingNoteData.length) {
      await tx.teaTastingNote.createMany({ data: teaTastingNoteData, skipDuplicates: true });
    }

    // 6. Catálogo de componentes de las infusiones.
    const componentIdByName = new Map<string, number>();
    for (const component of compositionCatalog) {
      const row = await tx.compositionComponent.upsert({
        where: { name: component.name },
        update: { type: component.type, note: component.note },
        create: { name: component.name, type: component.type, note: component.note },
      });
      componentIdByName.set(component.name, row.id);
    }

    // 7. Infusiones y relaciones. Se preparan todas las filas y se insertan por lotes.
    const infusionIdByName = new Map<string, number>();
    for (const item of infusions) {
      const infusion = await tx.infusion.upsert({
        where: { name: item.name },
        update: { description: item.description, plantParts: item.plantParts },
        create: { name: item.name, description: item.description, plantParts: item.plantParts },
      });
      infusionIdByName.set(item.name, infusion.id);
    }

    const managedInfusionIds = [...infusionIdByName.values()];
    await tx.infusionComposition.deleteMany({ where: { infusionId: { in: managedInfusionIds } } });
    await tx.infusionBenefit.deleteMany({ where: { infusionId: { in: managedInfusionIds } } });
    await tx.infusionTastingNote.deleteMany({ where: { infusionId: { in: managedInfusionIds } } });
    await tx.infusionPreparation.deleteMany({ where: { infusionId: { in: managedInfusionIds } } });

    const infusionCompositionData: { infusionId: number; componentId: number }[] = [];
    const infusionBenefitData: { infusionId: number; benefitId: number }[] = [];
    const infusionTastingNoteData: { infusionId: number; tastingNoteId: number }[] = [];
    const infusionPreparationData: {
      infusionId: number;
      name: string;
      method: string;
      temperature: string;
      time: string;
      quantity: string;
      instructions?: string;
      isPrimary: boolean;
    }[] = [];

    for (const item of infusions) {
      const infusionId = infusionIdByName.get(item.name);
      if (!infusionId) throw new Error(`No se pudo recuperar la infusión ${item.name}.`);

      for (const name of item.compositionNames) {
        const componentId = componentIdByName.get(name);
        if (!componentId) throw new Error(`Componente ${name} no encontrado para ${item.name}.`);
        infusionCompositionData.push({ infusionId, componentId });
      }

      for (const code of item.benefitCodes) {
        const benefitId = benefitIdByCode.get(code);
        if (!benefitId) throw new Error(`Beneficio ${code} no encontrado para ${item.name}.`);
        infusionBenefitData.push({ infusionId, benefitId });
      }

      for (const code of item.tastingNoteCodes) {
        const tastingNoteId = noteIdByCode.get(code);
        if (!tastingNoteId) throw new Error(`Nota ${code} no encontrada para ${item.name}.`);
        infusionTastingNoteData.push({ infusionId, tastingNoteId });
      }

      infusionPreparationData.push({
        ...item.preparation,
        infusionId,
        isPrimary: true,
      });
    }

    if (infusionCompositionData.length) {
      await tx.infusionComposition.createMany({
        data: infusionCompositionData,
        skipDuplicates: true,
      });
    }
    if (infusionBenefitData.length) {
      await tx.infusionBenefit.createMany({
        data: infusionBenefitData,
        skipDuplicates: true,
      });
    }
    if (infusionTastingNoteData.length) {
      await tx.infusionTastingNote.createMany({
        data: infusionTastingNoteData,
        skipDuplicates: true,
      });
    }
    if (infusionPreparationData.length) {
      await tx.infusionPreparation.createMany({ data: infusionPreparationData });
    }
  }, { maxWait: 20000, timeout: 180000 });

  const result = await prisma.$transaction([
    prisma.teaType.count(), prisma.tea.count(), prisma.benefit.count(), prisma.tastingNote.count(),
    prisma.preparation.count(), prisma.preparationTool.count(), prisma.teaBenefit.count(),
    prisma.teaTastingNote.count(), prisma.infusion.count(), prisma.compositionComponent.count(),
    prisma.infusionComposition.count(), prisma.infusionBenefit.count(), prisma.infusionTastingNote.count(),
  ]);
  console.log("Seed completado:");
  console.table({
    tipos: result[0], tes: result[1], beneficios: result[2], notasCata: result[3],
    preparaciones: result[4], utensilios: result[5], relacionesBeneficiosTe: result[6],
    relacionesNotasTe: result[7], infusionesTotales: result[8], componentes: result[9],
    relacionesComposicion: result[10], relacionesBeneficiosInfusion: result[11],
    relacionesNotasInfusion: result[12],
  });
}

main().catch((error) => {
  console.error("Error ejecutando el seed:", error);
  process.exitCode = 1;
}).finally(async () => {
  await prisma.$disconnect();
});
