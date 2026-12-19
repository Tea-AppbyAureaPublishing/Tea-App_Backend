import { readFile } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type TeaStoreSeed = {
  teaName: string;
  storeName: string;
  websiteUrl: string;
  productName: string | null;
  productUrl: string;
  price: number | null;
  currency: string | null;
  quantity: string | null;
  availabilityNote: string | null;
  shippingInfo: string | null;
  validationNote: string | null;
  checkedAt: string | null;
};

async function main() {
  const rows = JSON.parse(
    await readFile("prisma/data/tea-store-listings.json", "utf8"),
  ) as TeaStoreSeed[];

  if (rows.length !== 96) {
    throw new Error(`Se esperaban 96 relaciones TEA-99; se encontraron ${rows.length}.`);
  }

  const keys = new Set<string>();
  const teaNames = [...new Set(rows.map((row) => row.teaName))];
  if (teaNames.length !== 32) {
    throw new Error(`Se esperaban 32 tés; se encontraron ${teaNames.length}.`);
  }

  for (const row of rows) {
    const key = `${row.teaName}::${row.storeName.toLowerCase()}`;
    if (keys.has(key)) {
      throw new Error(`Relación duplicada en el seed: ${key}`);
    }
    keys.add(key);
    if (!row.productUrl.startsWith("http")) {
      throw new Error(`URL de producto inválida para ${key}`);
    }
  }

  const teaRecords = await prisma.tea.findMany({
    where: { name: { in: teaNames } },
    select: { id: true, name: true },
  });
  const teaIdByName = new Map(teaRecords.map((tea) => [tea.name, tea.id]));
  const missingTeas = teaNames.filter((name) => !teaIdByName.has(name));
  if (missingTeas.length) {
    throw new Error(`No existen estos tés en la base de datos: ${missingTeas.join(", ")}`);
  }

  await prisma.$transaction(async (tx) => {
    const storeIdByName = new Map<string, number>();

    for (const row of rows) {
      let storeId = storeIdByName.get(row.storeName);
      if (!storeId) {
        const store = await tx.store.upsert({
          where: { name: row.storeName },
          update: { websiteUrl: row.websiteUrl, isActive: true },
          create: { name: row.storeName, websiteUrl: row.websiteUrl, isActive: true },
        });
        storeId = store.id;
        storeIdByName.set(row.storeName, storeId);
      }

      const teaId = teaIdByName.get(row.teaName);
      if (!teaId) throw new Error(`No se pudo resolver el té ${row.teaName}.`);

      await tx.teaStoreListing.upsert({
        where: { teaId_storeId: { teaId, storeId } },
        update: {
          productName: row.productName,
          productUrl: row.productUrl,
          price: row.price,
          currency: row.currency ?? "EUR",
          quantity: row.quantity,
          availabilityNote: row.availabilityNote,
          shippingInfo: row.shippingInfo,
          validationNote: row.validationNote,
          checkedAt: row.checkedAt ? new Date(`${row.checkedAt}T00:00:00.000Z`) : null,
        },
        create: {
          teaId,
          storeId,
          productName: row.productName,
          productUrl: row.productUrl,
          price: row.price,
          currency: row.currency ?? "EUR",
          quantity: row.quantity,
          availabilityNote: row.availabilityNote,
          shippingInfo: row.shippingInfo,
          validationNote: row.validationNote,
          checkedAt: row.checkedAt ? new Date(`${row.checkedAt}T00:00:00.000Z`) : null,
        },
      });
    }
  }, { maxWait: 20000, timeout: 120000 });

  const [storeCount, listingCount] = await prisma.$transaction([
    prisma.store.count(),
    prisma.teaStoreListing.count(),
  ]);
  console.log(`TEA-99: importadas/actualizadas ${rows.length} relaciones de 32 tés.`);
  console.log(`Tiendas totales en BD: ${storeCount}; relaciones de tés totales: ${listingCount}.`);
}

main()
  .catch((error) => {
    console.error("Error importando tiendas de té:", error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
