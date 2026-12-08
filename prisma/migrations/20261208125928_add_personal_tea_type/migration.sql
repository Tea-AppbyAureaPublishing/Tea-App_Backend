/*
  Warnings:

  - A unique constraint covering the columns `[userId,name,type]` on the table `personal_teas` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "PersonalTeaType" AS ENUM ('TEA', 'INFUSION');

-- DropIndex
DROP INDEX "personal_teas_userId_name_key";

-- AlterTable
ALTER TABLE "personal_teas" ADD COLUMN     "type" "PersonalTeaType" NOT NULL DEFAULT 'TEA';

-- CreateIndex
CREATE UNIQUE INDEX "personal_teas_userId_name_type_key" ON "personal_teas"("userId", "name", "type");
