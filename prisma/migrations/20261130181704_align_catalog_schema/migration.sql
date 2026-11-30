/*
  Warnings:

  - You are about to drop the column `waterVolumeMl` on the `infusion_preparations` table. All the data in the column will be lost.
  - You are about to drop the column `category` on the `infusions` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `infusions` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `infusions` table. All the data in the column will be lost.
  - You are about to drop the column `isPublished` on the `infusions` table. All the data in the column will be lost.
  - You are about to drop the column `plantPart` on the `infusions` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `infusions` table. All the data in the column will be lost.
  - You are about to drop the column `waterVolumeMl` on the `personal_tea_preparations` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `personal_teas` table. All the data in the column will be lost.
  - You are about to drop the column `waterVolumeMl` on the `preparations` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `teas` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `teas` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `teas` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "infusions_name_idx";

-- DropIndex
DROP INDEX "personal_teas_userId_idx";

-- DropIndex
DROP INDEX "teas_name_idx";

-- AlterTable
ALTER TABLE "infusion_preparations" DROP COLUMN "waterVolumeMl";

-- AlterTable
ALTER TABLE "infusions" DROP COLUMN "category",
DROP COLUMN "createdAt",
DROP COLUMN "imageUrl",
DROP COLUMN "isPublished",
DROP COLUMN "plantPart",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "personal_tea_preparations" DROP COLUMN "waterVolumeMl";

-- AlterTable
ALTER TABLE "personal_teas" DROP COLUMN "imageUrl";

-- AlterTable
ALTER TABLE "preparations" DROP COLUMN "waterVolumeMl";

-- AlterTable
ALTER TABLE "teas" DROP COLUMN "createdAt",
DROP COLUMN "imageUrl",
DROP COLUMN "updatedAt";
