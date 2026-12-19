-- Add commercial details to tea store listings for TEA-99.
ALTER TABLE "tea_store_listings"
  ADD COLUMN "productName" VARCHAR(200),
  ADD COLUMN "quantity" VARCHAR(100),
  ADD COLUMN "availabilityNote" TEXT,
  ADD COLUMN "shippingInfo" TEXT,
  ADD COLUMN "validationNote" TEXT;
