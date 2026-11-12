-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(254) NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tea_types" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "description" TEXT,

    CONSTRAINT "tea_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "teas" (
    "id" SERIAL NOT NULL,
    "teaTypeId" INTEGER NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" VARCHAR(2048),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "teas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "benefits" (
    "id" SERIAL NOT NULL,
    "code" VARCHAR(80) NOT NULL,
    "label" VARCHAR(120) NOT NULL,

    CONSTRAINT "benefits_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tea_benefits" (
    "teaId" INTEGER NOT NULL,
    "benefitId" INTEGER NOT NULL,

    CONSTRAINT "tea_benefits_pkey" PRIMARY KEY ("teaId","benefitId")
);

-- CreateTable
CREATE TABLE "tasting_notes" (
    "id" SERIAL NOT NULL,
    "code" VARCHAR(80) NOT NULL,
    "label" VARCHAR(120) NOT NULL,

    CONSTRAINT "tasting_notes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tea_tasting_notes" (
    "teaId" INTEGER NOT NULL,
    "tastingNoteId" INTEGER NOT NULL,

    CONSTRAINT "tea_tasting_notes_pkey" PRIMARY KEY ("teaId","tastingNoteId")
);

-- CreateTable
CREATE TABLE "preparations" (
    "id" SERIAL NOT NULL,
    "teaId" INTEGER NOT NULL,
    "name" VARCHAR(120) NOT NULL DEFAULT 'Preparación principal',
    "method" VARCHAR(80) NOT NULL,
    "temperature" VARCHAR(100) NOT NULL,
    "time" VARCHAR(100) NOT NULL,
    "quantity" VARCHAR(100) NOT NULL,
    "waterVolumeMl" INTEGER NOT NULL DEFAULT 250,
    "instructions" TEXT,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "preparations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "preparation_tools" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "description" TEXT,

    CONSTRAINT "preparation_tools_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "preparation_tool_links" (
    "preparationId" INTEGER NOT NULL,
    "toolId" INTEGER NOT NULL,

    CONSTRAINT "preparation_tool_links_pkey" PRIMARY KEY ("preparationId","toolId")
);

-- CreateTable
CREATE TABLE "infusions" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "description" TEXT NOT NULL,
    "botanicalName" VARCHAR(180),
    "plantPart" VARCHAR(120),
    "category" VARCHAR(100),
    "safetyNotes" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "imageUrl" VARCHAR(2048),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "infusions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "infusion_benefits" (
    "infusionId" INTEGER NOT NULL,
    "benefitId" INTEGER NOT NULL,

    CONSTRAINT "infusion_benefits_pkey" PRIMARY KEY ("infusionId","benefitId")
);

-- CreateTable
CREATE TABLE "infusion_tasting_notes" (
    "infusionId" INTEGER NOT NULL,
    "tastingNoteId" INTEGER NOT NULL,

    CONSTRAINT "infusion_tasting_notes_pkey" PRIMARY KEY ("infusionId","tastingNoteId")
);

-- CreateTable
CREATE TABLE "infusion_preparations" (
    "id" SERIAL NOT NULL,
    "infusionId" INTEGER NOT NULL,
    "name" VARCHAR(120) NOT NULL DEFAULT 'Preparación principal',
    "method" VARCHAR(80) NOT NULL,
    "temperature" VARCHAR(100) NOT NULL,
    "time" VARCHAR(100) NOT NULL,
    "quantity" VARCHAR(100) NOT NULL,
    "waterVolumeMl" INTEGER NOT NULL DEFAULT 250,
    "instructions" TEXT,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "infusion_preparations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tea_favorites" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "teaId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tea_favorites_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "infusion_favorites" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "infusionId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "infusion_favorites_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "personal_teas" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "description" TEXT,
    "imageUrl" VARCHAR(2048),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "personal_teas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "personal_tea_benefits" (
    "personalTeaId" INTEGER NOT NULL,
    "benefitId" INTEGER NOT NULL,

    CONSTRAINT "personal_tea_benefits_pkey" PRIMARY KEY ("personalTeaId","benefitId")
);

-- CreateTable
CREATE TABLE "personal_tea_tasting_notes" (
    "personalTeaId" INTEGER NOT NULL,
    "tastingNoteId" INTEGER NOT NULL,

    CONSTRAINT "personal_tea_tasting_notes_pkey" PRIMARY KEY ("personalTeaId","tastingNoteId")
);

-- CreateTable
CREATE TABLE "personal_tea_preparations" (
    "id" SERIAL NOT NULL,
    "personalTeaId" INTEGER NOT NULL,
    "name" VARCHAR(120) NOT NULL DEFAULT 'Preparación principal',
    "method" VARCHAR(80),
    "temperature" VARCHAR(100),
    "time" VARCHAR(100),
    "quantity" VARCHAR(100),
    "waterVolumeMl" INTEGER DEFAULT 250,
    "instructions" TEXT,

    CONSTRAINT "personal_tea_preparations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stores" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "websiteUrl" VARCHAR(2048) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "stores_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tea_store_listings" (
    "id" SERIAL NOT NULL,
    "teaId" INTEGER NOT NULL,
    "storeId" INTEGER NOT NULL,
    "productUrl" VARCHAR(2048) NOT NULL,
    "price" DECIMAL(10,2),
    "currency" CHAR(3) DEFAULT 'EUR',
    "checkedAt" TIMESTAMP(3),

    CONSTRAINT "tea_store_listings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "infusion_store_listings" (
    "id" SERIAL NOT NULL,
    "infusionId" INTEGER NOT NULL,
    "storeId" INTEGER NOT NULL,
    "productUrl" VARCHAR(2048) NOT NULL,
    "price" DECIMAL(10,2),
    "currency" CHAR(3) DEFAULT 'EUR',
    "checkedAt" TIMESTAMP(3),

    CONSTRAINT "infusion_store_listings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "tea_types_name_key" ON "tea_types"("name");

-- CreateIndex
CREATE UNIQUE INDEX "teas_name_key" ON "teas"("name");

-- CreateIndex
CREATE INDEX "teas_teaTypeId_idx" ON "teas"("teaTypeId");

-- CreateIndex
CREATE INDEX "teas_name_idx" ON "teas"("name");

-- CreateIndex
CREATE UNIQUE INDEX "benefits_code_key" ON "benefits"("code");

-- CreateIndex
CREATE INDEX "tea_benefits_benefitId_idx" ON "tea_benefits"("benefitId");

-- CreateIndex
CREATE UNIQUE INDEX "tasting_notes_code_key" ON "tasting_notes"("code");

-- CreateIndex
CREATE INDEX "tea_tasting_notes_tastingNoteId_idx" ON "tea_tasting_notes"("tastingNoteId");

-- CreateIndex
CREATE INDEX "preparations_teaId_idx" ON "preparations"("teaId");

-- CreateIndex
CREATE UNIQUE INDEX "preparation_tools_name_key" ON "preparation_tools"("name");

-- CreateIndex
CREATE INDEX "preparation_tool_links_toolId_idx" ON "preparation_tool_links"("toolId");

-- CreateIndex
CREATE UNIQUE INDEX "infusions_name_key" ON "infusions"("name");

-- CreateIndex
CREATE INDEX "infusions_name_idx" ON "infusions"("name");

-- CreateIndex
CREATE INDEX "infusion_benefits_benefitId_idx" ON "infusion_benefits"("benefitId");

-- CreateIndex
CREATE INDEX "infusion_tasting_notes_tastingNoteId_idx" ON "infusion_tasting_notes"("tastingNoteId");

-- CreateIndex
CREATE INDEX "infusion_preparations_infusionId_idx" ON "infusion_preparations"("infusionId");

-- CreateIndex
CREATE INDEX "tea_favorites_teaId_idx" ON "tea_favorites"("teaId");

-- CreateIndex
CREATE UNIQUE INDEX "tea_favorites_userId_teaId_key" ON "tea_favorites"("userId", "teaId");

-- CreateIndex
CREATE INDEX "infusion_favorites_infusionId_idx" ON "infusion_favorites"("infusionId");

-- CreateIndex
CREATE UNIQUE INDEX "infusion_favorites_userId_infusionId_key" ON "infusion_favorites"("userId", "infusionId");

-- CreateIndex
CREATE INDEX "personal_teas_userId_idx" ON "personal_teas"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "personal_teas_userId_name_key" ON "personal_teas"("userId", "name");

-- CreateIndex
CREATE INDEX "personal_tea_benefits_benefitId_idx" ON "personal_tea_benefits"("benefitId");

-- CreateIndex
CREATE INDEX "personal_tea_tasting_notes_tastingNoteId_idx" ON "personal_tea_tasting_notes"("tastingNoteId");

-- CreateIndex
CREATE INDEX "personal_tea_preparations_personalTeaId_idx" ON "personal_tea_preparations"("personalTeaId");

-- CreateIndex
CREATE UNIQUE INDEX "stores_name_key" ON "stores"("name");

-- CreateIndex
CREATE INDEX "tea_store_listings_storeId_idx" ON "tea_store_listings"("storeId");

-- CreateIndex
CREATE UNIQUE INDEX "tea_store_listings_teaId_storeId_key" ON "tea_store_listings"("teaId", "storeId");

-- CreateIndex
CREATE INDEX "infusion_store_listings_storeId_idx" ON "infusion_store_listings"("storeId");

-- CreateIndex
CREATE UNIQUE INDEX "infusion_store_listings_infusionId_storeId_key" ON "infusion_store_listings"("infusionId", "storeId");

-- AddForeignKey
ALTER TABLE "teas" ADD CONSTRAINT "teas_teaTypeId_fkey" FOREIGN KEY ("teaTypeId") REFERENCES "tea_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_benefits" ADD CONSTRAINT "tea_benefits_teaId_fkey" FOREIGN KEY ("teaId") REFERENCES "teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_benefits" ADD CONSTRAINT "tea_benefits_benefitId_fkey" FOREIGN KEY ("benefitId") REFERENCES "benefits"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_tasting_notes" ADD CONSTRAINT "tea_tasting_notes_teaId_fkey" FOREIGN KEY ("teaId") REFERENCES "teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_tasting_notes" ADD CONSTRAINT "tea_tasting_notes_tastingNoteId_fkey" FOREIGN KEY ("tastingNoteId") REFERENCES "tasting_notes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "preparations" ADD CONSTRAINT "preparations_teaId_fkey" FOREIGN KEY ("teaId") REFERENCES "teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "preparation_tool_links" ADD CONSTRAINT "preparation_tool_links_preparationId_fkey" FOREIGN KEY ("preparationId") REFERENCES "preparations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "preparation_tool_links" ADD CONSTRAINT "preparation_tool_links_toolId_fkey" FOREIGN KEY ("toolId") REFERENCES "preparation_tools"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_benefits" ADD CONSTRAINT "infusion_benefits_infusionId_fkey" FOREIGN KEY ("infusionId") REFERENCES "infusions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_benefits" ADD CONSTRAINT "infusion_benefits_benefitId_fkey" FOREIGN KEY ("benefitId") REFERENCES "benefits"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_tasting_notes" ADD CONSTRAINT "infusion_tasting_notes_infusionId_fkey" FOREIGN KEY ("infusionId") REFERENCES "infusions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_tasting_notes" ADD CONSTRAINT "infusion_tasting_notes_tastingNoteId_fkey" FOREIGN KEY ("tastingNoteId") REFERENCES "tasting_notes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_preparations" ADD CONSTRAINT "infusion_preparations_infusionId_fkey" FOREIGN KEY ("infusionId") REFERENCES "infusions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_favorites" ADD CONSTRAINT "tea_favorites_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_favorites" ADD CONSTRAINT "tea_favorites_teaId_fkey" FOREIGN KEY ("teaId") REFERENCES "teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_favorites" ADD CONSTRAINT "infusion_favorites_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_favorites" ADD CONSTRAINT "infusion_favorites_infusionId_fkey" FOREIGN KEY ("infusionId") REFERENCES "infusions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "personal_teas" ADD CONSTRAINT "personal_teas_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "personal_tea_benefits" ADD CONSTRAINT "personal_tea_benefits_personalTeaId_fkey" FOREIGN KEY ("personalTeaId") REFERENCES "personal_teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "personal_tea_benefits" ADD CONSTRAINT "personal_tea_benefits_benefitId_fkey" FOREIGN KEY ("benefitId") REFERENCES "benefits"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "personal_tea_tasting_notes" ADD CONSTRAINT "personal_tea_tasting_notes_personalTeaId_fkey" FOREIGN KEY ("personalTeaId") REFERENCES "personal_teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "personal_tea_tasting_notes" ADD CONSTRAINT "personal_tea_tasting_notes_tastingNoteId_fkey" FOREIGN KEY ("tastingNoteId") REFERENCES "tasting_notes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "personal_tea_preparations" ADD CONSTRAINT "personal_tea_preparations_personalTeaId_fkey" FOREIGN KEY ("personalTeaId") REFERENCES "personal_teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_store_listings" ADD CONSTRAINT "tea_store_listings_teaId_fkey" FOREIGN KEY ("teaId") REFERENCES "teas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tea_store_listings" ADD CONSTRAINT "tea_store_listings_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "stores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_store_listings" ADD CONSTRAINT "infusion_store_listings_infusionId_fkey" FOREIGN KEY ("infusionId") REFERENCES "infusions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "infusion_store_listings" ADD CONSTRAINT "infusion_store_listings_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "stores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
