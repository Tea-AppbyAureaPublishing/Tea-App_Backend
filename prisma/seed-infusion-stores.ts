import { readFile } from "node:fs/promises";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type Row = {
  infusionName: string;
  storeName: string;
  websiteUrl: string;
  productUrl: string;
  price: number | null;
  currency?: string;
  checkedAt?: string | null;
};

async function main() {
  const rows = JSON.parse(
    await readFile("prisma/data/infusion-store-listings.json", "utf8"),
  ) as Row[];

  const names = [...new Set(rows.map((r) => r.infusionName))];
  const infusions = await prisma.infusion.findMany({
    where: { name: { in: names } },
    select: { id: true, name: true },
  });

  const ids = new Map(infusions.map((i) => [i.name, i.id]));
  const missing = names.filter((n) => !ids.has(n));
  if (missing.length)
    throw new Error(`Infusiones no encontradas: ${missing.join(", ")}`);

  await prisma.$transaction(
    async (tx) => {
      for (const row of rows) {
        if (!row.productUrl.startsWith("http")) {
          throw new Error(`URL inválida: ${row.productUrl}`);
        }

        const infusionId = ids.get(row.infusionName)!;

        const store = await tx.store.upsert({
          where: { name: row.storeName },
          update: { websiteUrl: row.websiteUrl, isActive: true },
          create: { name: row.storeName, websiteUrl: row.websiteUrl },
        });

        await tx.infusionStoreListing.upsert({
          where: {
            infusionId_storeId: { infusionId, storeId: store.id },
          },
          update: {
            productUrl: row.productUrl,
            price: row.price,
            currency: row.currency ?? "EUR",
            checkedAt: row.checkedAt ? new Date(row.checkedAt) : null,
          },
          create: {
            infusionId,
            storeId: store.id,
            productUrl: row.productUrl,
            price: row.price,
            currency: row.currency ?? "EUR",
            checkedAt: row.checkedAt ? new Date(row.checkedAt) : null,
          },
        });
      }
    },
    { maxWait: 20000, timeout: 120000 },
  );

  console.log("Relaciones de infusiones procesadas:", rows.length);
  console.log("Total en BD:", await prisma.infusionStoreListing.count());
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
