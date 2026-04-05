/*
  Warnings:

  - A unique constraint covering the columns `[franchiseId,customizationId]` on the table `FranchiseCustomization` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[franchiseId,integrationId]` on the table `FranchiseIntegration` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[franchiseId,ruleId]` on the table `FranchiseRule` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "FranchiseCustomization_franchiseId_customizationId_key" ON "FranchiseCustomization"("franchiseId", "customizationId");

-- CreateIndex
CREATE UNIQUE INDEX "FranchiseIntegration_franchiseId_integrationId_key" ON "FranchiseIntegration"("franchiseId", "integrationId");

-- CreateIndex
CREATE UNIQUE INDEX "FranchiseRule_franchiseId_ruleId_key" ON "FranchiseRule"("franchiseId", "ruleId");
