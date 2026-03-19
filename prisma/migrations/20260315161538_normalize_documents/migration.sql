/*
  Warnings:

  - You are about to drop the column `customizationId` on the `Document` table. All the data in the column will be lost.
  - You are about to drop the column `franchiseId` on the `Document` table. All the data in the column will be lost.
  - You are about to drop the column `integrationId` on the `Document` table. All the data in the column will be lost.
  - You are about to drop the column `ruleId` on the `Document` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_customizationId_fkey";

-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_franchiseId_fkey";

-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_integrationId_fkey";

-- DropForeignKey
ALTER TABLE "Document" DROP CONSTRAINT "Document_ruleId_fkey";

-- AlterTable
ALTER TABLE "Document" DROP COLUMN "customizationId",
DROP COLUMN "franchiseId",
DROP COLUMN "integrationId",
DROP COLUMN "ruleId";

-- CreateTable
CREATE TABLE "RuleDocument" (
    "ruleId" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "linkedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "CustomizationDocument" (
    "customizationId" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "linkedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "IntegrationDocument" (
    "integrationId" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "linkedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "RuleDocument_ruleId_documentId_key" ON "RuleDocument"("ruleId", "documentId");

-- CreateIndex
CREATE UNIQUE INDEX "CustomizationDocument_customizationId_documentId_key" ON "CustomizationDocument"("customizationId", "documentId");

-- CreateIndex
CREATE UNIQUE INDEX "IntegrationDocument_integrationId_documentId_key" ON "IntegrationDocument"("integrationId", "documentId");

-- AddForeignKey
ALTER TABLE "RuleDocument" ADD CONSTRAINT "RuleDocument_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "BusinessRule"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RuleDocument" ADD CONSTRAINT "RuleDocument_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CustomizationDocument" ADD CONSTRAINT "CustomizationDocument_customizationId_fkey" FOREIGN KEY ("customizationId") REFERENCES "Customization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CustomizationDocument" ADD CONSTRAINT "CustomizationDocument_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IntegrationDocument" ADD CONSTRAINT "IntegrationDocument_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "Integration"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IntegrationDocument" ADD CONSTRAINT "IntegrationDocument_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
