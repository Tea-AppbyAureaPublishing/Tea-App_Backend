ALTER TABLE "infusions"
ADD COLUMN "plantParts" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

ALTER TABLE "infusion_preparations"
ALTER COLUMN "method" TYPE VARCHAR(500);

CREATE TABLE "composition_components" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "type" VARCHAR(80) NOT NULL,
    "note" TEXT,
    CONSTRAINT "composition_components_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "infusion_compositions" (
    "infusionId" INTEGER NOT NULL,
    "componentId" INTEGER NOT NULL,
    CONSTRAINT "infusion_compositions_pkey" PRIMARY KEY ("infusionId", "componentId")
);

CREATE UNIQUE INDEX "composition_components_name_key" ON "composition_components"("name");
CREATE INDEX "infusion_compositions_componentId_idx" ON "infusion_compositions"("componentId");

ALTER TABLE "infusion_compositions"
ADD CONSTRAINT "infusion_compositions_infusionId_fkey"
FOREIGN KEY ("infusionId") REFERENCES "infusions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "infusion_compositions"
ADD CONSTRAINT "infusion_compositions_componentId_fkey"
FOREIGN KEY ("componentId") REFERENCES "composition_components"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
