import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Mínimos del catálogo vigente definidos en docs/02-catalogo-infusiones.md
 * y en los datos declarados por prisma/seed.ts.
 *
 * Importante: el catálogo de investigación vigente contiene 29 infusiones.
 * Los valores antiguos de 53 infusiones y 137/189 relaciones mezclaban
 * registros heredados de una base local anterior con el catálogo vigente.
 */
const expectedMinimums = {
  teaTypes: 7,
  teas: 32,
  benefits: 18,
  tastingNotes: 19,
  teaPreparations: 36,
  preparationTools: 4,
  teaBenefits: 170,
  teaTastingNotes: 103,
  infusions: 29,
  compositionComponents: 65,
  infusionCompositions: 153,
  infusionBenefits: 67,
  infusionTastingNotes: 130,
  infusionPreparations: 29,
} as const;

async function main() {
  const [
    teaTypes,
    teas,
    benefits,
    tastingNotes,
    teaPreparations,
    preparationTools,
    teaBenefits,
    teaTastingNotes,
    infusions,
    compositionComponents,
    infusionCompositions,
    infusionBenefits,
    infusionTastingNotes,
    infusionPreparations,
  ] = await prisma.$transaction([
    prisma.teaType.count(),
    prisma.tea.count(),
    prisma.benefit.count(),
    prisma.tastingNote.count(),
    prisma.preparation.count(),
    prisma.preparationTool.count(),
    prisma.teaBenefit.count(),
    prisma.teaTastingNote.count(),
    prisma.infusion.count(),
    prisma.compositionComponent.count(),
    prisma.infusionComposition.count(),
    prisma.infusionBenefit.count(),
    prisma.infusionTastingNote.count(),
    prisma.infusionPreparation.count(),
  ]);

  const actual = {
    teaTypes,
    teas,
    benefits,
    tastingNotes,
    teaPreparations,
    preparationTools,
    teaBenefits,
    teaTastingNotes,
    infusions,
    compositionComponents,
    infusionCompositions,
    infusionBenefits,
    infusionTastingNotes,
    infusionPreparations,
  };

  console.table(
    Object.fromEntries(
      Object.entries(actual).map(([key, value]) => [
        key,
        {
          actual: value,
          mínimoEsperado: expectedMinimums[key as keyof typeof expectedMinimums],
          estado:
            value >= expectedMinimums[key as keyof typeof expectedMinimums]
              ? "OK"
              : "FALTA",
        },
      ]),
    ),
  );

  const failed = Object.entries(expectedMinimums).filter(
    ([key, minimum]) => actual[key as keyof typeof actual] < minimum,
  );

  const infusionsWithoutPrimaryPreparation = await prisma.infusion.findMany({
    where: { preparations: { none: { isPrimary: true } } },
    select: { name: true },
  });

  if (infusionsWithoutPrimaryPreparation.length) {
    console.error(
      "Infusiones sin preparación principal:",
      infusionsWithoutPrimaryPreparation.map((item) => item.name).join(", "),
    );
  }

  if (failed.length || infusionsWithoutPrimaryPreparation.length) {
    throw new Error("La verificación del catálogo ha detectado datos incompletos.");
  }

  console.log(
    "Verificación correcta: los mínimos del catálogo vigente están presentes y todas las infusiones tienen preparación principal.",
  );
}

main()
  .catch((error) => {
    console.error("Error verificando el catálogo:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
